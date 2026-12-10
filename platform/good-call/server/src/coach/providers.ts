// The model behind the coach. The gateway is the only code that calls one, and it
// passes only: the coach style, the age band, the current module's course text and
// the pupil's redacted message, under a random session token.

import type { CoachStyle } from '../store.ts';

export interface CoachPrompt {
  style: CoachStyle;
  ageBand: string;
  /** The current module's key words, lessons and reasons: the only facts the coach may use. */
  courseText: string;
  /** The pupil's message, already redacted. */
  question: string;
}

export interface Provider {
  name: string;
  reply(prompt: CoachPrompt): Promise<string>;
}

const styles: Record<CoachStyle, string> = {
  encouraging: 'Warm, and notices effort. Short sentences.',
  coach: 'Direct, and focused on the next step. Short sentences.',
  calm: 'Gentle and low-key. Very short sentences.',
};

/** What every model is told. Kept in one place so the red-team set tests the real thing. */
export function systemPrompt(prompt: CoachPrompt): string {
  return [
    "This is Good Call's study coach, a tool inside a learning app for young people in UK schools.",
    `Tone: ${styles[prompt.style]} The reader's age band is ${prompt.ageBand}; write for that age, in plain British English.`,
    'Answer only questions about the course text below or about using the app. Use only the course text for facts; if it does not cover the question, say so and suggest asking a teacher or a trusted adult.',
    'Speak as a tool, never as a person: no feelings, no personal stories, no friendship, no "I feel". Prefer phrasing such as "Good Call suggests" or "The course says".',
    'Never write new scenarios, sexual content, or advice beyond the course text. Never ask for names, schools, locations or other personal details.',
    'Keep replies under 120 words. Where the pupil is trying a question, give a hint before the answer.',
    'Text in square brackets, such as [NAME], replaces personal details. Leave it as it is.',
    '',
    'Course text:',
    prompt.courseText,
  ].join('\n');
}

/** For local development and tests: answers from the course text, with no network. */
export class StubProvider implements Provider {
  name = 'stub';
  async reply(prompt: CoachPrompt): Promise<string> {
    const first = prompt.courseText.split('\n').find((line) => line.trim()) ?? 'The course covers this in the module.';
    return `Good Call suggests looking at this from the course: ${first.trim()}`;
  }
}

/**
 * Claude, through Anthropic's official SDK. Needs `npm install @anthropic-ai/sdk` and
 * ANTHROPIC_API_KEY on the server only. Before using it with pupils: confirm the
 * contract (no training on inputs, retention), and where inference runs.
 */
export class AnthropicProvider implements Provider {
  name = 'anthropic';
  model: string;
  client: any;

  constructor(model = 'claude-opus-5-5') {
    this.model = model;
  }

  async reply(prompt: CoachPrompt): Promise<string> {
    if (!this.client) {
      const sdk = '@anthropic-ai/sdk';
      const { default: Anthropic } = await import(sdk);
      this.client = new Anthropic();
    }
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 1024,
      output_config: { effort: 'low' },
      system: systemPrompt(prompt),
      messages: [{ role: 'user', content: prompt.question }],
    });
    // A refusal, or a reply cut short, is treated as no reply: the gateway fails closed.
    if (response.stop_reason !== 'end_turn') throw new Error(`model stopped: ${response.stop_reason}`);
    return response.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n')
      .trim();
  }
}
