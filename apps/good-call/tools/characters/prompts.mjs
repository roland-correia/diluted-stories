// Writes docs/character-prompts.md: the exact prompts for painting every character in
// the cast (src/lib/cast.ts), pose by pose, ready to copy into an image tool by hand.
// paint.mjs uses the same prompts to paint them automatically.
//
//   node tools/characters/prompts.mjs

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { app, cast, courseName, posesFor, promptFor } from './prompt-text.mjs';

const fence = (text) => `\`\`\`text\n${text}\n\`\`\``;
const how = { idle: 'new chat', blink: 'edit the idle picture' };
const lines = [
  '# Character prompts',
  '',
  'Written by `node tools/characters/prompts.mjs` from the cast in `src/lib/cast.ts`; do not edit by hand.',
  'Read [character-art.md](character-art.md) first. The quickest way is to let',
  '`tools/characters/paint.mjs` paint them all with these same prompts; this sheet is for painting by hand.',
  '',
  'For each character, paint **idle** first, in a new chat. Then, in the same chat with the idle picture',
  'attached, make the **blink** as an edit, and the other poses from it as a reference. Save each picture as',
  '`tools/characters/raw/<id>/<pose>.png`.',
  '',
];

const section = (title, members) => {
  lines.push(`## ${title}`, '');
  for (const member of members) {
    const age = member.age === 'older' ? 'Older adult' : member.age[0].toUpperCase() + member.age.slice(1);
    lines.push(`### ${member.name} (\`${member.id}\`)`, '', `${age}.${member.unlock ? ` Unlocked by ${courseName(member.unlock)}.` : ''}`, '');
    for (const pose of posesFor(member)) lines.push(`**${pose}** (${how[pose] ?? 'idle picture attached'})`, '', fence(promptFor(member, pose)), '');
  }
};

section('Open from the start', cast.filter((c) => !c.extra && !c.unlock));
section('Unlocked by courses', cast.filter((c) => c.unlock));
section('In scenes only', cast.filter((c) => c.extra));

writeFileSync(join(app, 'docs/character-prompts.md'), `${lines.join('\n').trimEnd()}\n`);
console.log(`Prompts for ${cast.length} characters written to docs/character-prompts.md`);
