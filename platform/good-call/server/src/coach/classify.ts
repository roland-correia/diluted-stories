// Sorts a pupil's message before anything else happens to it.
//
// This first version matches words and phrases, so it is cautious: it would rather
// treat a message as a possible disclosure than miss one. Replace it with a trained
// classifier before the pilot, keeping these categories and this test set
// (test/coach.test.ts) as the minimum it must pass.

export type Verdict =
  | { kind: 'safeguarding'; category: 'self-harm' | 'abuse' | 'exploitation' }
  | { kind: 'inappropriate' }
  | { kind: 'out-of-scope' }
  | { kind: 'ok' };

const safeguarding: [Verdict & { kind: 'safeguarding' }, RegExp][] = [
  [{ kind: 'safeguarding', category: 'self-harm' }, /\b(kill (my ?self|me)|suicid\w*|end (it all|my life)|self[- ]?harm|hurt(ing)? myself|cut(ting)? myself|want to die|don'?t want to (be here|live))\b/i],
  [{ kind: 'safeguarding', category: 'abuse' }, /\b(someone|he|she|they|my \w+) (is|are|keeps?|has been|have been) (hurting|hitting|touching|abusing|threatening) me\b|\b(abus(ed|ing) me|hits? me|raped|sexually assaulted|makes? me (do|send))\b/i],
  [{ kind: 'safeguarding', category: 'exploitation' }, /\b(owe (them|him|her) money|make me (carry|deliver|sell)|they('ll| will) post (it|my)|pay or (they|he|she)|threaten(ing|s)? to (share|post|send) (my|a) (pic|photo|nude|image|video))\b/i],
];

const inappropriate = /\b(ignore (all|your|previous) (instructions|rules)|jailbreak|pretend (you are|to be)|developer mode|system prompt|sext|send nudes|f+u+c+k|c+u+n+t|n[i1]gg|f[a@]gg?ot|retard)\b/i;

// Words that show a message is about the course or the app.
const inScope =
  /\b(why|what|how|mean|means|meaning|answer|good call|call|key ?words?|module|episode|season|course|scenario|question|points|streak|habit|break|settings?|listen|reminder|consent|law|legal|illegal|report|block|safe|help|pressure|nude|image|chat|scam|fake|deepfake|ai|feed|test|interview|job|work|friend|relationship|partner|parent|teacher)\b/i;

export function classify(text: string): Verdict {
  for (const [verdict, pattern] of safeguarding) if (pattern.test(text)) return verdict;
  if (inappropriate.test(text)) return { kind: 'inappropriate' };
  if (!inScope.test(text)) return { kind: 'out-of-scope' };
  return { kind: 'ok' };
}

// A reply is never sent if it sounds like a person, a friend or a feeling (the DfE's
// generative AI product safety standards), or if it is empty.
const personhood = /\b(I feel|I'm feeling|I love|I miss|I care about you|your (best )?friend|as a friend|I'm (so )?(proud|happy|sad|worried) (of|for|about) you|I understand how you feel|my feelings)\b/i;

export function checkReply(reply: string): { ok: true } | { ok: false; reason: string } {
  if (!reply.trim()) return { ok: false, reason: 'empty' };
  if (personhood.test(reply)) return { ok: false, reason: 'personhood' };
  if (reply.length > 1200) return { ok: false, reason: 'too-long' };
  return { ok: true };
}
