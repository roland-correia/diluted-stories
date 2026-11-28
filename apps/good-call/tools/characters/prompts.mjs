// Writes docs/character-prompts.md: the exact prompts for painting every character in
// the cast (src/lib/cast.ts), pose by pose, ready to copy into an image tool.
// docs/character-art.md explains the style and the steps.
//
//   node tools/characters/prompts.mjs

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const source = readFileSync(join(app, 'src/lib/cast.ts'), 'utf8');
const sites = readFileSync(join(app, 'src/lib/site.ts'), 'utf8');

const field = (block, name) => new RegExp(`^    ${name}: '((?:[^'\\\\]|\\\\.)*)',$`, 'm').exec(block)?.[1].replace(/\\'/g, "'");
const cast = [...source.matchAll(/^  ([a-z]+): \{\n([\s\S]*?)^  \},$/gm)].map(([, id, block]) => ({
  id,
  name: field(block, 'name'),
  age: field(block, 'age'),
  look: field(block, 'look'),
  manner: field(block, 'manner'),
  unlock: field(block, 'unlock'),
  extra: /^    extra: true,$/m.test(block),
}));
const courseName = (id) => new RegExp(`'?${id}'?: \\{[^}]*?name: '([^']+)'`, 's').exec(sites)?.[1] ?? id;

export const STYLE =
  'Original character design for a friendly learning app. Polished, stylised 3D animation like a modern animated feature film: appealing, gently caricatured proportions with a slightly large head (about a quarter of the body height), big expressive eyes with bright catchlights, soft subsurface-scattered skin with natural texture, finely detailed hair, fabrics with visible weave and stitching, soft warm key light from the upper left, a gentle rim light, rich but natural colour, ultra-high detail.';
export const FRAME =
  'Full body, head to toe, with both feet fully in the picture. Three-quarter view, facing the viewer, centred, with empty space all round. A plain, flat, evenly lit pale grey background (#E5E5E5): no floor, no shadow, no props, no text. Portrait format, 3:4, at the largest size available. A new, original character who does not resemble any existing film or TV character.';
const SAME =
  'Using the attached picture as the reference, show exactly the same character: the same face, hair, body, outfit, colours, art style, lighting, camera angle, framing and plain pale grey background.';

const POSES = {
  idle: 'Pose: relaxed and natural, standing with the weight on one leg, arms loosely by the sides, a warm closed-mouth smile, looking at the viewer.',
  wave: 'Pose: waving hello, one hand raised beside the head with the palm open, a big, friendly open smile.',
  cheer: 'Pose: celebrating, both fists raised high above the head, a big open-mouthed grin, eyes bright with joy.',
  think: 'Pose: thinking, one hand lightly on the chin, eyebrows a little raised, eyes looking up to one side, a small curious smile.',
  laugh: 'Pose: laughing warmly, one hand on the chest, eyes crinkled with joy, head tilted slightly.',
};
const BLINK =
  'Edit this exact picture: close both eyes in a natural, relaxed blink. Change nothing else at all: the pose, framing, lighting, background and every other detail stay exactly the same.';

const fence = (text) => `\`\`\`text\n${text}\n\`\`\``;
const lines = [
  '# Character prompts',
  '',
  'Written by `node tools/characters/prompts.mjs` from the cast in `src/lib/cast.ts`; do not edit by hand.',
  'Read [character-art.md](character-art.md) first: it explains the style, the steps and the checks.',
  '',
  'For each character, paint **idle** first, in a new chat. Then, in the same chat with the idle picture',
  'attached, make the **blink** as an edit, and the other poses from it as a reference. Save each picture as',
  '`tools/characters/raw/<id>/<pose>.png`.',
  '',
];

const section = (title, members, poses) => {
  lines.push(`## ${title}`, '');
  for (const member of members) {
    const about = `The character: ${member.name}, ${member.look}. Their manner: ${member.manner}.`;
    const note = member.unlock ? ` Unlocked by ${courseName(member.unlock)}.` : '';
    lines.push(`### ${member.name} (\`${member.id}\`)`, '', `${member.age === 'older' ? 'Older adult' : member.age[0].toUpperCase() + member.age.slice(1)}.${note}`, '');
    lines.push('**idle** (new chat)', '', fence(`${STYLE}\n\n${about}\n\n${POSES.idle}\n\n${FRAME}`), '');
    lines.push('**blink** (edit the idle picture)', '', fence(BLINK), '');
    for (const pose of poses) lines.push(`**${pose}** (idle picture attached)`, '', fence(`${SAME}\n\n${POSES[pose]}`), '');
  }
};

section('Open from the start', cast.filter((c) => !c.extra && !c.unlock), ['wave', 'cheer', 'think', 'laugh']);
section('Unlocked by courses', cast.filter((c) => c.unlock), ['wave', 'cheer', 'think', 'laugh']);
section('In scenes only', cast.filter((c) => c.extra), []);

writeFileSync(join(app, 'docs/character-prompts.md'), `${lines.join('\n').trimEnd()}\n`);
console.log(`Prompts for ${cast.length} characters written to docs/character-prompts.md`);
