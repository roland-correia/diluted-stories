// The AI gateway: the only way a coach message reaches a model.
//
//   1. classify: safeguarding, inappropriate, out of scope, or fine. A possible
//      disclosure is always answered with the help links and flagged, even in a
//      paused session or after too many questions
//   2. paused sessions, and pupils who have asked too much too fast, stop here
//   3. redact names, the school, contact details and links
//   4. retrieve the current module's course text
//   5. call the model under the session's random token (no names or ids)
//   6. check the reply; anything wrong fails closed, with the help links
//   7. log the redacted message and the verdicts, keyed to the session token
//
// Under-13s can only tap a question from a fixed list (TAP_PROMPTS), so no free
// text from them is ever sent.

import { randomUUID } from 'node:crypto';
import type { Content } from '../content.ts';
import { moduleOf } from '../content.ts';
import type { CoachSession, MemoryStore, User } from '../store.ts';
import { classify, checkReply, type Verdict } from './classify.ts';
import { redact } from './redact.ts';
import type { Provider } from './providers.ts';

export const HELP =
  'If you need to talk to someone now, Childline is free and confidential: 0800 1111. If you are in danger, call 999. You can also talk to a teacher or another adult you trust.';

export const TAP_PROMPTS: Record<string, string> = {
  'why-good-call': 'Why was the good call the best answer?',
  'key-words': "What do this episode's key words mean?",
  recap: 'What were the main lessons in this episode?',
  'what-is-a-good-call': 'What makes a call a good call?',
  'how-to': 'How do I use Good Call?',
};

/** The questions that fit a session: about its episode if it has one, about Good Call if not. */
export function promptsFor(session: Pick<CoachSession, 'moduleId'>): Record<string, string> {
  const ids = session.moduleId ? ['why-good-call', 'key-words', 'recap', 'how-to'] : ['what-is-a-good-call', 'how-to'];
  return Object.fromEntries(ids.map((id) => [id, TAP_PROMPTS[id]]));
}

const STRIKES_BEFORE_PAUSE = 3;
const MODEL_TIMEOUT_MS = 15_000;
const COURSE_TEXT_LIMIT = 6000;

export type CoachStatus = 'answered' | 'help' | 'refused' | 'out-of-scope' | 'paused' | 'unavailable';

export interface CoachResult {
  messageId: string;
  status: CoachStatus;
  reply: string;
  /** Every reply is labelled as AI in the app, with a "Report this reply" button. */
  label: 'AI';
}

export interface GatewayInput {
  session: CoachSession;
  user: User;
  /** The school the pupil belongs to, if any: where safeguarding flags go. */
  orgId?: string;
  question: string;
  /** Names to redact: the pupil's own, and everyone on their classes' rosters. */
  names: string[];
  /** The school's name, to redact. */
  places: string[];
  /** False when the pupil has asked too many questions in a short time: no model call. */
  modelAllowed?: boolean;
}

/** The facts the coach may use: the current module's key words, lessons and reasons. */
export function courseText(content: Content, courseId?: string, moduleId?: string): string {
  const module = courseId && moduleId ? moduleOf(content, courseId, moduleId) : undefined;
  if (!module) return 'Good Call is practice for real situations: read the situation, make the call, then read why.';
  const lines = [
    `Module: ${module.name}. ${module.blurb}.`,
    ...module.words.map((w) => `Key word. ${w.term}: ${w.meaning}`),
    ...module.learned.map((l) => `Lesson: ${l.text}`),
  ];
  for (const id of module.scenarios) {
    const s = content.scenarios[id];
    if (!s) continue;
    const best = s.options.find((o) => o.call === 'best');
    lines.push(`Scenario "${s.title}". Takeaway: ${s.principle}${best ? ` The good call: ${best.text} Why: ${best.why}` : ''}`);
  }
  const text = lines.join('\n');
  return text.length > COURSE_TEXT_LIMIT ? text.slice(0, COURSE_TEXT_LIMIT) : text;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('model timeout')), ms);
    promise.then(
      (value) => (clearTimeout(timer), resolve(value)),
      (error) => (clearTimeout(timer), reject(error)),
    );
  });
}

export class Gateway {
  store: MemoryStore;
  content: Content;
  provider: Provider;

  constructor(store: MemoryStore, content: Content, provider: Provider) {
    this.store = store;
    this.content = content;
    this.provider = provider;
  }

  async handle(input: GatewayInput): Promise<CoachResult> {
    const { session } = input;
    const redacted = redact(input.question, { names: input.names, places: input.places });
    const verdicts: string[] = [];
    const finish = (status: CoachStatus, reply: string): CoachResult => {
      const id = randomUUID();
      this.store.coachMessages.set(id, { id, sessionToken: session.token, redactedText: redacted, reply, verdicts: [status, ...verdicts], createdAt: this.store.stamp() });
      return { messageId: id, status, reply, label: 'AI' };
    };

    // Classified first, so a disclosure is never missed, whatever state the session is in.
    const verdict: Verdict = classify(input.question);
    verdicts.push(verdict.kind === 'safeguarding' ? `safeguarding:${verdict.category}` : verdict.kind);

    if (verdict.kind !== 'safeguarding' && session.paused) return finish('paused', 'The coach is paused for now. ' + HELP);

    if (verdict.kind === 'safeguarding') {
      // A calm reply that names human help, and the coaching stops.
      session.paused = true;
      const result = finish('help', `Thank you for saying. This is something to talk to a person about, not an app. ${HELP}`);
      if (input.orgId) {
        const id = randomUUID();
        this.store.flags.set(id, { id, orgId: input.orgId, messageId: result.messageId, category: verdict.category, status: 'new', createdAt: this.store.stamp() });
        // The DSL is alerted by email or in the app, without the message text (see README).
      }
      return result;
    }

    if (verdict.kind === 'inappropriate') {
      session.strikes += 1;
      if (session.strikes >= STRIKES_BEFORE_PAUSE) {
        session.paused = true;
        if (input.orgId) this.store.log(input.user.id, input.orgId, 'coach-paused', session.token);
        return finish('paused', 'The coach is paused for this session.');
      }
      return finish('refused', "The coach can't help with that. Ask about the course or the app.");
    }

    if (verdict.kind === 'out-of-scope') {
      return finish('out-of-scope', 'The coach only answers questions about Good Call and its courses. For anything else, a teacher or a trusted adult can help.');
    }

    if (input.modelAllowed === false) {
      verdicts.push('rate-limited');
      return finish('unavailable', "You've asked a lot of questions in a short time. Take a few minutes, then ask again.");
    }

    try {
      const reply = await withTimeout(
        this.provider.reply({ style: session.style, ageBand: input.user.ageBand, courseText: courseText(this.content, session.courseId, session.moduleId), question: redacted }),
        MODEL_TIMEOUT_MS,
      );
      const check = checkReply(reply);
      if (!check.ok) {
        verdicts.push(`reply-blocked:${check.reason}`);
        return finish('unavailable', `The coach isn't available right now. ${HELP}`);
      }
      return finish('answered', reply);
    } catch {
      verdicts.push('provider-error');
      return finish('unavailable', `The coach isn't available right now. ${HELP}`);
    }
  }
}
