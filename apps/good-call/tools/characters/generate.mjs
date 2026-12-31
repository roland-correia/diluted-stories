// Makes the characters visitors choose from, with DiceBear's online generator:
//   node tools/characters/generate.mjs
//
// The style is "Jonna" by DiceBear, released under CC0 1.0 (public domain):
// https://www.dicebear.com/styles/jonna/ and https://www.dicebear.com/licenses/
// Every part of each character is chosen below, so running this again draws the same ones.
//
// Writes the characters people choose from to public/characters/<id>.svg (200 x 200, no
// background), src/data/characters.json (the list) and src/data/character-art.json (the
// drawings, for the app); and the people on Search to public/cast/ and src/data/cast-art.json.
// The eyes of every drawing are in the same place, so portraits can be centred on them
// (src/lib/characters.ts).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const INK = '2a2229';

/** `label` is what a screen reader says for each one. */
const people = {
  braids: { label: 'Long braids, gold earrings and a yellow cardigan', hair: 'twinBraids', hairColor: '241a18', skin: '7b4a2d', clothes: 'cardigan', clothesColor: 'e8b23a', accent: 'fdf6e3', mouth: 'smile', eyes: 'round', eyebrows: 'soft', nose: 'round', head: 'round', bust: 'medium', earrings: ['hoop', 'e8b23a'] },
  hijab: { label: 'Teal hijab and a striped top', hair: 'headscarf', hairColor: '14695d', headwear: '1f8a7a', skin: 'c98f62', clothes: 'wideStripe', clothesColor: 'f3ede1', accent: '2e4a63', mouth: 'beam', eyes: 'lashes', eyebrows: 'lifted', nose: 'soft', head: 'long', bust: 'slim' },
  afro: { label: 'Afro and a green hoodie', hair: 'afro', hairColor: '1f1716', skin: '6e4229', clothes: 'hoodie', clothesColor: '2f8f63', accent: 'f4d35e', mouth: 'grin', eyes: 'round', eyebrows: 'soft', nose: 'wide', head: 'full', bust: 'broad' },
  ginger: { label: 'Wavy red hair, freckles and dungarees', hair: 'wavy', hairColor: 'c4562a', skin: 'f6d2ba', clothes: 'dungarees', clothesColor: '3f6fa8', accent: 'f6e3b0', mouth: 'grin', eyes: 'round', eyebrows: 'soft', nose: 'button', head: 'round', bust: 'slim', details: 'freckles' },
  turban: { label: 'Blue turban, full beard and a cream shirt', hair: 'turban', hairColor: '2a1d1a', headwear: '2f5fa8', skin: 'b57a4a', clothes: 'shirt', clothesColor: 'f0e4cf', accent: '8c5a2b', mouth: 'smile', eyes: 'tapered', eyebrows: 'bold', nose: 'straight', head: 'long', bust: 'broad', facialHair: 'full' },
  bob: { label: 'Black bob, glasses and a pink polo neck', hair: 'bob', hairColor: '1d1a22', skin: 'f1cda6', clothes: 'turtleneck', clothesColor: 'e2889b', accent: 'fff3ee', mouth: 'content', eyes: 'tapered', eyebrows: 'soft', nose: 'soft', head: 'round', bust: 'slim', glasses: ['panto', '2b2430'] },
  curls: { label: 'Long brown curls and an orange T-shirt', hair: 'curly', hairColor: '4a2c1d', skin: 'a9683c', clothes: 'ringer', clothesColor: 'ef8a4c', accent: 'fdf0dc', mouth: 'laugh', eyes: 'round', eyebrows: 'raised', nose: 'wide', head: 'round', bust: 'medium' },
  silver: { label: 'Short grey hair, glasses and a purple knitted vest', hair: 'crop', hairColor: 'c9c6c2', skin: 'eec1a0', clothes: 'knitVest', clothesColor: '7a5ea8', accent: 'f0e4cf', mouth: 'smile', eyes: 'downturned', eyebrows: 'soft', nose: 'long', head: 'square', bust: 'medium', glasses: ['square', '3a3238'], details: 'fineLines' },
  fade: { label: 'Short fade and a red varsity jacket', hair: 'fade', hairColor: '1c1514', skin: '7a4a2f', clothes: 'varsity', clothesColor: 'c23b3b', accent: 'fbf1de', mouth: 'beam', eyes: 'round', eyebrows: 'soft', nose: 'broad', head: 'slim', bust: 'medium' },
  long: { label: 'Long dark hair and a blue top', hair: 'long', hairColor: '2c1b17', skin: 'd9a274', clothes: 'vee', clothesColor: '3c7fc0', accent: 'eaf3fb', mouth: 'smilingLips', eyes: 'lashes', eyebrows: 'lifted', nose: 'curved', head: 'long', bust: 'slim', earrings: ['stud', 'f4d35e'] },
  blond: { label: 'Blond hair and a navy jumper', hair: 'sidePart', hairColor: 'e0b65c', skin: 'f7d9c4', clothes: 'crew', clothesColor: '2f4466', accent: 'f7d9c4', mouth: 'smile', eyes: 'round', eyebrows: 'soft', nose: 'straight', head: 'square', bust: 'broad' },
  puffs: { label: 'Hair in two puffs, vitiligo and a purple top', hair: 'puffs', hairColor: '2a1a17', skin: '8a5533', clothes: 'scoop', clothesColor: '8a63c4', accent: 'f0e8fb', mouth: 'smilingFullLips', eyes: 'upturned', eyebrows: 'raised', nose: 'broad', head: 'full', bust: 'medium', details: 'vitiligo', earrings: ['drop', 'f4d35e'] },
  curtains: { label: 'Brown curtains, a blue hearing aid and a green top', hair: 'curtains', hairColor: '6b4428', skin: 'f3cbb0', clothes: 'roundCollar', clothesColor: '63a37b', accent: 'fdf6e3', mouth: 'beam', eyes: 'upward', eyebrows: 'lifted', nose: 'button', head: 'slim', bust: 'slim', hearingAid: ['behindEar', '3c7fc0'] },
  locs: { label: 'Locs, a goatee and a striped blue shirt', hair: 'locs', hairColor: '2b1c18', skin: '65402a', clothes: 'pinstripe', clothesColor: '5b86b5', accent: 'eaf3fb', mouth: 'content', eyes: 'tapered', eyebrows: 'bold', nose: 'wide', head: 'long', bust: 'broad', facialHair: 'goatee' },
  beanie: { label: 'Mustard beanie and a grey jumper', hair: 'beanie', hairColor: '5a3522', headwear: 'e0a42e', skin: 'e9b68e', clothes: 'zigzag', clothesColor: '5d6b78', accent: 'e0a42e', mouth: 'smirk', eyes: 'round', eyebrows: 'soft', nose: 'soft', head: 'round', bust: 'medium' },
  moustache: { label: 'Bald, with a grey moustache and a red bow tie', hair: 'bald', hairColor: '8b8580', skin: 'c48a5e', clothes: 'bowTie', clothesColor: 'f0e4cf', accent: 'b8434f', mouth: 'smile', eyes: 'round', eyebrows: 'bold', nose: 'long', head: 'full', bust: 'broad', facialHair: 'walrus' },
  ponytail: { label: 'High ponytail and a yellow hoodie', hair: 'ponytail', hairColor: '2a1a16', skin: 'e3b48c', clothes: 'hoodie', clothesColor: 'f2c037', accent: '3a3238', mouth: 'grin', eyes: 'lashes', eyebrows: 'lifted', nose: 'button', head: 'round', bust: 'slim' },
  cap: { label: 'Blue cap and a coral T-shirt', hair: 'cap', hairColor: '3a241b', headwear: '2f6fd0', skin: '8f5a37', clothes: 'ringer', clothesColor: 'f07b62', accent: 'fdf0dc', mouth: 'smirk', eyes: 'round', eyebrows: 'bold', nose: 'broad', head: 'slim', bust: 'medium' },
  boxbraids: { label: 'Box braids and a turquoise top', hair: 'boxBraids', hairColor: '231816', skin: '5f3a26', clothes: 'vee', clothesColor: '2aa7a0', accent: 'eafaf7', mouth: 'laugh', eyes: 'lashes', eyebrows: 'soft', nose: 'wide', head: 'full', bust: 'medium', earrings: ['stud', 'f4d35e'] },
  cornrows: { label: 'Cornrows and a purple hoodie', hair: 'cornrows', hairColor: '1c1514', skin: '7d4d30', clothes: 'hoodie', clothesColor: '7a55c7', accent: 'f4d35e', mouth: 'content', eyes: 'tapered', eyebrows: 'bold', nose: 'broad', head: 'long', bust: 'broad' },
  quiff: { label: 'Dark quiff and a green varsity jacket', hair: 'quiff', hairColor: '2c1b17', skin: 'cf9566', clothes: 'varsity', clothesColor: '2f8f63', accent: 'fbf1de', mouth: 'beam', eyes: 'round', eyebrows: 'bold', nose: 'curved', head: 'square', bust: 'medium' },
  topknot: { label: 'Top knot, round glasses and a red polo neck', hair: 'topKnot', hairColor: '1d1a22', skin: 'f0c9a2', clothes: 'turtleneck', clothesColor: 'd6453f', accent: 'fff3ee', mouth: 'smile', eyes: 'tapered', eyebrows: 'raised', nose: 'soft', head: 'round', bust: 'slim', glasses: ['panto', '2b2430'] },
  buzz: { label: 'Buzz cut and an orange jumper', hair: 'buzz', hairColor: '6b4a2f', skin: 'f3cdb2', clothes: 'crew', clothesColor: 'ee8434', accent: 'f3cdb2', mouth: 'grin', eyes: 'round', eyebrows: 'soft', nose: 'straight', head: 'full', bust: 'broad' },
  shag: { label: 'Shaggy pink hair and a blue striped top', hair: 'shag', hairColor: 'e58aa6', skin: 'f6dcc8', clothes: 'wideStripe', clothesColor: 'f3ede1', accent: '3c6fd1', mouth: 'smilingLips', eyes: 'upturned', eyebrows: 'raised', nose: 'button', head: 'slim', bust: 'slim' },
};

/**
 * The people on Search. Nobody can choose these, and nobody above is ever used on Search,
 * so the character someone picks is only ever theirs. Each one's hair is unlike any above.
 */
const cast = {
  halfup: { hair: 'halfUp', hairColor: '3a211a', skin: 'c58a5c', clothes: 'dots', clothesColor: 'f4d35e', accent: '2b2430', mouth: 'smile', eyes: 'happy', eyebrows: 'soft', nose: 'soft', head: 'round', bust: 'medium' },
  undercut: { hair: 'undercut', hairColor: '1f1716', skin: 'f0c9a2', clothes: 'polo', clothesColor: '3fae9b', accent: 'eafaf7', mouth: 'beam', eyes: 'round', eyebrows: 'bold', nose: 'straight', head: 'square', bust: 'medium' },
  bobpart: { hair: 'bobPart', hairColor: '6a3fa0', skin: '7b4a2d', clothes: 'block', clothesColor: '8fd3f0', accent: '2e4a63', mouth: 'grin', eyes: 'upturned', eyebrows: 'raised', nose: 'round', head: 'round', bust: 'slim' },
  mop: { hair: 'mop', hairColor: '5a3522', skin: '9a6238', clothes: 'grid', clothesColor: 'f0e4cf', accent: '2f8f63', mouth: 'content', eyes: 'round', eyebrows: 'soft', nose: 'wide', head: 'full', bust: 'broad' },
  receding: { hair: 'receding', hairColor: '8b8580', skin: 'eec1a0', clothes: 'workVest', clothesColor: 'd6453f', accent: 'fdf6e3', mouth: 'smile', eyes: 'downturned', eyebrows: 'bold', nose: 'long', head: 'square', bust: 'broad', details: 'fineLines' },
  curlybob: { hair: 'curlyBob', hairColor: '2a1a17', skin: '6e4229', clothes: 'blazer', clothesColor: '3c6fd1', accent: 'fdf6e3', mouth: 'smilingFullLips', eyes: 'lashes', eyebrows: 'lifted', nose: 'broad', head: 'full', bust: 'medium', glasses: ['catEye', '2b2430'] },
  lowbun: { hair: 'lowBun', hairColor: '1d1a22', skin: 'e3b48c', clothes: 'blazer', clothesColor: 'f2c037', accent: 'fff3ee', mouth: 'smile', eyes: 'tapered', eyebrows: 'soft', nose: 'soft', head: 'long', bust: 'slim' },
  fringe: { hair: 'fringe', hairColor: 'c4562a', skin: 'f6d2ba', clothes: 'roundCollar', clothesColor: 'f3ede1', accent: 'e2889b', mouth: 'aside', eyes: 'aside', eyebrows: 'raised', nose: 'button', head: 'round', bust: 'slim', details: 'freckles' },
  balding: { hair: 'balding', hairColor: '2a1d1a', skin: '7d4d30', clothes: 'shirt', clothesColor: 'ef8a4c', accent: 'fdf0dc', mouth: 'smile', eyes: 'round', eyebrows: 'bold', nose: 'broad', head: 'long', bust: 'broad', glasses: ['browline', '2b2430'], facialHair: 'circle' },
  headband: { hair: 'headband', hairColor: '4a2c1d', headwear: 'f07b62', skin: 'c98f62', clothes: 'apron', clothesColor: '3f9e7d', accent: 'fdf6e3', mouth: 'laugh', eyes: 'happy', eyebrows: 'lifted', nose: 'curved', head: 'round', bust: 'medium' },
  headwrap: { hair: 'headwrap', hairColor: '1f1716', headwear: 'f2a03d', skin: '5f3a26', clothes: 'wrap', clothesColor: 'f3ede1', accent: 'd6453f', mouth: 'smilingLips', eyes: 'lashes', eyebrows: 'soft', nose: 'wide', head: 'full', bust: 'medium', earrings: ['hoop', 'f4d35e'] },
  scrubs: { hair: 'curls', hairColor: 'e0b65c', skin: 'f7d9c4', clothes: 'scrubs', clothesColor: '3aa7b8', accent: 'eafaf7', mouth: 'beam', eyes: 'round', eyebrows: 'soft', nose: 'button', head: 'round', bust: 'medium' },
  braid: { hair: 'braid', hairColor: '2c1b17', skin: 'a9683c', clothes: 'kurta', clothesColor: 'f07b62', accent: 'f4d35e', mouth: 'grin', eyes: 'lashes', eyebrows: 'lifted', nose: 'curved', head: 'long', bust: 'slim' },
  buckethat: { hair: 'bucketHat', hairColor: '3a241b', headwear: 'f4d35e', skin: 'd9a274', clothes: 'tank', clothesColor: '3c7fc0', accent: 'fdf6e3', mouth: 'cheer', eyes: 'happy', eyebrows: 'raised', nose: 'round', head: 'slim', bust: 'slim' },
  sunhat: { hair: 'sunHat', hairColor: '6b4428', headwear: 'f0d9a0', skin: 'f1cda6', clothes: 'dungarees', clothesColor: 'c23b3b', accent: 'f6e3b0', mouth: 'smile', eyes: 'round', eyebrows: 'soft', nose: 'soft', head: 'round', bust: 'medium' },
  longbeanie: { hair: 'beanieLong', hairColor: 'e58aa6', headwear: '2f8f63', skin: 'f3cbb0', clothes: 'scarf', clothesColor: 'f2c037', accent: 'd6453f', mouth: 'smirk', eyes: 'upward', eyebrows: 'raised', nose: 'button', head: 'slim', bust: 'slim' },
  beret: { hair: 'beret', hairColor: '2b1c18', headwear: 'c23b3b', skin: '8a5533', clothes: 'pinstripe', clothesColor: 'f3ede1', accent: '2e4a63', mouth: 'smile', eyes: 'round', eyebrows: 'soft', nose: 'wide', head: 'full', bust: 'medium' },
  elder: { hair: 'wavy', hairColor: 'dad6d2', skin: 'e9b68e', clothes: 'cardigan', clothesColor: '4f9fc4', accent: 'fdf6e3', mouth: 'smile', eyes: 'happy', eyebrows: 'soft', nose: 'curved', head: 'round', bust: 'medium', glasses: ['panto', '3a3238'], details: 'wrinkles' },
};

function address(id, p) {
  const query = new URLSearchParams({ seed: id, inkColor: INK, skinColor: p.skin, clothesColor: p.clothesColor, accentColor: p.accent, hairColor: p.hairColor, hairProbability: '100' });
  if (p.headwear) query.set('headwearColor', p.headwear);
  for (const part of ['hair', 'clothes', 'mouth', 'eyes', 'eyebrows', 'nose', 'head', 'bust']) query.set(`${part}Variant`, p[part]);
  for (const part of ['details', 'facialHair', 'glasses', 'earrings', 'hearingAid']) {
    const value = p[part];
    query.set(`${part}Probability`, value ? '100' : '0');
    if (!value) continue;
    query.set(`${part}Variant`, Array.isArray(value) ? value[0] : value);
    if (Array.isArray(value)) query.set(`${part}Color`, value[1]);
  }
  return `https://api.dicebear.com/11.x/jonna/svg?${query}`;
}

/** The drawing on its own: no background or metadata, and each shared part written out where it is used. */
function tidy(id, svg) {
  let text = svg.replace(/<metadata[\s\S]*?<\/metadata>/, '').replace(/<!--[\s\S]*?-->/g, '');
  const parts = new Map();
  // The generator lists every part in <defs> as <g id="...">, and places it with <use>.
  const takePart = () => {
    const start = text.search(/<g id="/);
    if (start < 0) return false;
    let depth = 0;
    const tag = /<g\b[^>]*>|<\/g>/g;
    tag.lastIndex = start;
    for (let m; (m = tag.exec(text)); ) {
      depth += m[0] === '</g>' ? -1 : 1;
      if (depth > 0) continue;
      const whole = text.slice(start, tag.lastIndex);
      parts.set(/id="([^"]+)"/.exec(whole)[1], whole.replace(/^<g id="[^"]+">/, '').replace(/<\/g>$/, ''));
      text = text.slice(0, start) + text.slice(tag.lastIndex);
      return true;
    }
    throw new Error(`${id}: a part is not closed`);
  };
  while (takePart());
  const place = (body) =>
    body.replace(/<use\b([^>]*)\/>/g, (_, attributes) => {
      const part = parts.get(/href="#([^"]+)"/.exec(attributes)[1]);
      if (part === undefined) throw new Error(`${id}: a part is missing`);
      const transform = /transform="([^"]+)"/.exec(attributes)?.[1];
      return `<g${transform ? ` transform="${transform}"` : ''}>${place(part)}</g>`;
    });
  const clips = [...text.matchAll(/<clipPath id="(?!clip-)[^"]+">[\s\S]*?<\/clipPath>/g)].map((m) => m[0]).join('');
  const root = /<g transform="[^"]+"><use[\s\S]*?<\/g>/.exec(text);
  if (!root) throw new Error(`${id}: the drawing has changed shape`);
  let body = (clips ? `<defs>${clips}</defs>` : '') + place(root[0]);
  // Their own clip ids, so two characters can share a page.
  body = body.replace(/id="(jonna\w+)"/g, `id="${id}-$1"`).replace(/url\(#(jonna\w+)\)/g, `url(#${id}-$1)`);
  if (/<use|href=|<script|<image|\bon\w+=/i.test(body)) throw new Error(`${id}: something unexpected in the drawing`);
  return body;
}

const site = fileURLToPath(new URL('../../', import.meta.url));

/** Draws each one into public/<folder>, and gives back the drawings for the app. */
async function draw(everyone, name) {
  const folder = `${site}public/${name}`;
  mkdirSync(folder, { recursive: true });
  for (const file of readdirSync(folder)) rmSync(`${folder}/${file}`);
  const drawings = {};
  for (const [id, person] of Object.entries(everyone)) {
    const reply = await fetch(address(id, person));
    if (!reply.ok) throw new Error(`${id}: ${reply.status} ${await reply.text()}`);
    const body = tidy(id, await reply.text());
    writeFileSync(`${folder}/${id}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">${body}</svg>\n`);
    drawings[id] = body;
  }
  return drawings;
}

const clash = Object.keys(cast).filter((id) => people[id] || Object.values(people).some((p) => p.hair === cast[id].hair && p.clothes === cast[id].clothes));
if (clash.length) throw new Error(`Too like someone a visitor can choose: ${clash}`);

const drawings = await draw(people, 'characters');
const castDrawings = await draw(cast, 'cast');
writeFileSync(`${site}src/data/characters.json`, `${JSON.stringify(Object.entries(people).map(([id, { label }]) => ({ id, label })), null, 2)}\n`);
writeFileSync(`${site}src/data/character-art.json`, `${JSON.stringify(drawings, null, 1)}\n`);
writeFileSync(`${site}src/data/cast-art.json`, `${JSON.stringify(castDrawings, null, 1)}\n`);
console.log(`Made ${Object.keys(drawings).length} characters, and ${Object.keys(castDrawings).length} for Search.`);
