// The cast (read from src/lib/cast.ts) and the words used to paint them. Shared by
// prompts.mjs (the prompt sheet for painting by hand) and paint.mjs (painting
// automatically), so both ask for exactly the same thing.

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const app = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const source = readFileSync(join(app, 'src/lib/cast.ts'), 'utf8');
const sites = readFileSync(join(app, 'src/lib/site.ts'), 'utf8');
const field = (block, name) => new RegExp(`^    ${name}: '((?:[^'\\\\]|\\\\.)*)',$`, 'm').exec(block)?.[1].replace(/\\'/g, "'");

/** Everyone in the cast, in roster order. */
export const cast = [...source.matchAll(/^  ([a-z]+): \{\n([\s\S]*?)^  \},$/gm)].map(([, id, block]) => ({
  id,
  name: field(block, 'name'),
  age: field(block, 'age'),
  look: field(block, 'look'),
  manner: field(block, 'manner'),
  unlock: field(block, 'unlock'),
  extra: /^    extra: true,$/m.test(block),
}));

export const courseName = (id) => new RegExp(`'?${id}'?: \\{[^}]*?name: '([^']+)'`, 's').exec(sites)?.[1] ?? id;

/** The poses each kind of character needs. Scene-only characters just stand and blink. */
export const posesFor = (member) => (member.extra ? ['idle', 'blink'] : ['idle', 'blink', 'wave', 'cheer', 'think', 'laugh']);

export const STYLE =
  'Original character design for a friendly learning app. Polished, stylised 3D animation like a modern animated feature film: appealing, gently caricatured proportions with a slightly large head (about a quarter of the body height), big expressive eyes with bright catchlights, soft subsurface-scattered skin with natural texture, finely detailed hair, fabrics with visible weave and stitching, soft warm key light from the upper left, a gentle rim light, rich but natural colour, ultra-high detail.';

export const FRAME =
  'Full body, head to toe, with both feet fully in the picture. Three-quarter view, facing the viewer, centred, with empty space all round. A plain, flat, evenly lit pale grey background (#E5E5E5): no floor, no shadow, no props, no text. Portrait format, 3:4, at the largest size available. A new, original character who does not resemble any existing film or TV character.';

const SAME =
  'Using the attached picture as the reference, show exactly the same character: the same face, hair, body, outfit, colours, art style, lighting, camera angle, framing and plain pale grey background.';

const POSE = {
  idle: 'Pose: relaxed and natural, standing with the weight on one leg, arms loosely by the sides, a warm closed-mouth smile, looking at the viewer.',
  wave: 'Pose: waving hello, one hand raised beside the head with the palm open, a big, friendly open smile.',
  cheer: 'Pose: celebrating, both fists raised high above the head, a big open-mouthed grin, eyes bright with joy.',
  think: 'Pose: thinking, one hand lightly on the chin, eyebrows a little raised, eyes looking up to one side, a small curious smile.',
  laugh: 'Pose: laughing warmly, one hand on the chest, eyes crinkled with joy, head tilted slightly.',
};

export const BLINK =
  'Edit this exact picture: close both eyes in a natural, relaxed blink. Change nothing else at all: the pose, framing, lighting, background and every other detail stay exactly the same.';

const about = (member) => `The character: ${member.name}, ${member.look}. Their manner: ${member.manner}.`;

/**
 * The prompt for one pose. Idle is painted from words alone; the blink is an edit of
 * the idle picture; the other poses are painted with the idle picture attached.
 */
export function promptFor(member, pose) {
  if (pose === 'idle') return `${STYLE}\n\n${about(member)}\n\n${POSE.idle}\n\n${FRAME}`;
  if (pose === 'blink') return BLINK;
  return `${SAME}\n\n${about(member)}\n\n${POSE[pose]}\n\nFull body, head to toe, with both feet fully in the picture. No text.`;
}
