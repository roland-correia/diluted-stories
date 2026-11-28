// The cast: original, hand-briefed characters in a polished 3D animated-film style,
// painted as images (docs/character-art.md has the brief and the exact prompts) and
// cut out and framed by tools/characters. A character is used once their art exists:
//
// - Visitors play one of them. Amara is everyone's character to begin with; the others
//   open from the start or are unlocked by finishing a course, as their art arrives.
// - The other people in the scenes come from the cast too: adults, teenagers and children.

import art from '../data/cast-art.json';
import type { SetId } from './site';

export const poses = ['idle', 'blink', 'wave', 'cheer', 'think', 'laugh'] as const;
export type Pose = (typeof poses)[number];

export type Age = 'adult' | 'older' | 'teen' | 'child';

export interface CastMember {
  name: string;
  age: Age;
  /** What they look like and wear: the heart of their prompt in docs/character-art.md. */
  look: string;
  /** How they carry themselves, for their expressions. */
  manner: string;
  /** The course that unlocks them. Without one, they are open from the start. */
  unlock?: SetId;
  /** Only in scenes: not offered as the visitor's own character. */
  extra?: boolean;
  /**
   * The close-ups the stage shows while nobody is tapping it, in order, like a showroom:
   * where each looks (x and y in the figure's units, 120 x 222, feet at y 214), how close,
   * and what to call it. Measured on the character's idle picture.
   */
  showcase?: Shot[];
}

export interface Shot {
  label: string;
  detail: string;
  x: number;
  y: number;
  zoom: number;
}

export const cast = {
  // ---- open from the start
  amara: {
    name: 'Amara',
    age: 'adult',
    look: 'a Black British woman in her mid-twenties with deep brown skin and big natural coily hair in a high puff, wearing a mustard cardigan over a white T-shirt, high-waisted light-blue jeans and white trainers',
    manner: 'warm and confident, with an easy laugh',
    showcase: [
      { label: 'Amara', detail: 'Warm and confident', x: 63, y: 47, zoom: 3 },
      { label: 'Hair', detail: 'Natural coils in a high puff', x: 60, y: 26, zoom: 2.6 },
      { label: 'Top', detail: 'Mustard knit cardigan, white tee', x: 60, y: 88, zoom: 2 },
      { label: 'Jeans', detail: 'High-waisted, light blue', x: 59, y: 150, zoom: 1.7 },
      { label: 'Shoes', detail: 'Clean white trainers', x: 57, y: 204, zoom: 2.8 },
    ],
  },
  kai: {
    name: 'Kai',
    age: 'adult',
    look: 'a Japanese-Brazilian man in his early twenties with light tan skin and messy black hair with a short undercut, wearing a teal bomber jacket over a grey hoodie, black joggers and chunky trainers',
    manner: 'curious and playful',
  },
  priya: {
    name: 'Priya',
    age: 'adult',
    look: 'a British Indian woman in her early twenties with medium brown skin and long thick black hair in a side braid, wearing a coral top under a cropped denim jacket, olive cargo trousers and trainers',
    manner: 'bright and kind',
  },
  tom: {
    name: 'Tom',
    age: 'adult',
    look: 'a white Scottish man in his thirties with fair skin, tousled ginger hair and a short ginger beard, wearing a green checked flannel shirt with the sleeves rolled up, tan chinos and brown boots',
    manner: 'gentle and steady',
  },
  sofia: {
    name: 'Sofia',
    age: 'adult',
    look: 'a Mexican woman in her thirties with olive skin and shoulder-length dark brown wavy hair, wearing a burgundy knitted jumper, black jeans and ankle boots',
    manner: 'funny and grounded',
  },
  rowan: {
    name: 'Rowan',
    age: 'adult',
    look: 'a non-binary person in their mid-twenties with pale skin, rosy cheeks and short lilac hair shaved on one side, wearing an oversized lavender hoodie, grey utility trousers and chunky trainers',
    manner: 'thoughtful, with a gentle sense of humour',
  },
  grace: {
    name: 'Grace',
    age: 'older',
    look: 'a Black Caribbean grandmother of about seventy with dark brown skin and short silver curls, wearing a pearl necklace, a floral blouse under a teal cardigan, navy trousers and comfortable shoes',
    manner: 'wise and twinkly',
  },
  walter: {
    name: 'Walter',
    age: 'older',
    look: 'a white English grandad in his seventies with pale skin, neat white hair and a white moustache, wearing a tweed flat cap, a cream cable-knit jumper and brown corduroy trousers',
    manner: 'kind and a little cheeky',
  },

  // ---- unlocked by a course, each wearing that course's item
  leila: {
    name: 'Leila',
    age: 'adult',
    unlock: 'consent',
    look: 'a Moroccan-French woman in her twenties with light brown skin and a dark curly bob, wearing a small red heart pin on a denim jacket over a navy-and-white striped top, black jeans and red trainers',
    manner: 'open and sure of herself',
  },
  marcus: {
    name: 'Marcus',
    age: 'adult',
    unlock: 'respect-first',
    look: 'a Black British man in his twenties with dark brown skin and short twists, wearing a round enamel badge on a navy varsity jacket over a white T-shirt, grey joggers and white trainers',
    manner: 'easy-going and respectful',
  },
  jin: {
    name: 'Jin',
    age: 'adult',
    unlock: 'online',
    look: 'a Korean woman in her twenties with light skin and glossy straight black hair in a long ponytail, with sunglasses pushed up on her head, wearing an oversized pastel-pink sweatshirt, white wide-leg jeans and trainers',
    manner: 'sharp and upbeat',
  },
  yusuf: {
    name: 'Yusuf',
    age: 'adult',
    unlock: 'racism',
    look: 'a Somali British man in his twenties with deep brown skin, short black hair and a neat beard, wearing a long striped wool scarf, a charcoal peacoat and dark jeans',
    manner: 'calm and thoughtful',
  },
  hana: {
    name: 'Hana',
    age: 'adult',
    unlock: 'parent-newborn',
    look: 'a Japanese woman in her thirties with light skin and black hair in a messy bun held with little gold star clips, wearing a soft sage-green jumper and loose cream linen trousers',
    manner: 'tired but happy, a new parent',
  },
  nia: {
    name: 'Nia',
    age: 'adult',
    unlock: 'parent-baby',
    look: 'a Ghanaian British woman in her thirties with dark brown skin and long box braids, wearing gold hoop earrings, a mustard wrap top and olive trousers',
    manner: 'patient and joyful',
  },
  ollie: {
    name: 'Ollie',
    age: 'adult',
    unlock: 'parent-toddler',
    look: 'a white man in his thirties with light skin and light brown stubble, wearing a chunky orange knitted beanie, a navy padded gilet over a grey hoodie, and jeans',
    manner: 'cheerful, a hands-on dad',
  },
  rosa: {
    name: 'Rosa',
    age: 'adult',
    unlock: 'parent-preschool',
    look: 'a Filipino woman in her thirties with tan skin and long dark hair held back by a wide yellow headband, wearing denim dungarees over a white T-shirt and trainers',
    manner: 'energetic and encouraging',
  },
  dev: {
    name: 'Dev',
    age: 'adult',
    unlock: 'parent-school',
    look: 'an Indian British man in his forties with brown skin and short salt-and-pepper hair, wearing a red baseball cap, a navy polo shirt, khaki trousers and trainers',
    manner: 'reassuring, like a good coach',
  },
  zoe: {
    name: 'Zoe',
    age: 'teen',
    unlock: 'parent-teen',
    look: 'a mixed-race teenage girl of about sixteen with light brown skin and curly light brown hair in two puffs, with big over-ear headphones round her neck, wearing an oversized green hoodie, black leggings and chunky trainers',
    manner: 'a bit too cool, secretly sweet',
  },
  elena: {
    name: 'Elena',
    age: 'adult',
    unlock: 'parent-adoption',
    look: 'a Ukrainian British woman in her forties with fair skin and blonde hair in a loose low bun, with a small flower tucked behind her ear, wearing a soft blue cardigan over a white blouse and a long navy skirt',
    manner: 'warm and steady',
  },
  finn: {
    name: 'Finn',
    age: 'adult',
    unlock: 'parent-you',
    look: 'an Irish man in his twenties with fair skin covered in freckles and curly strawberry-blond hair, wearing a cosy oatmeal jumper and dark green trousers',
    manner: 'relaxed and kind to himself',
  },
  aisha: {
    name: 'Aisha',
    age: 'adult',
    unlock: 'interview',
    look: 'a Pakistani British woman in her twenties with medium brown skin, wearing a dusty-pink hijab, thick tortoiseshell glasses, a navy blazer over a cream top and tailored trousers',
    manner: 'prepared and quietly confident',
  },
  theo: {
    name: 'Theo',
    age: 'adult',
    unlock: 'administrator',
    look: 'a Greek Cypriot man in his thirties with olive skin and a dark quiff, wearing a burgundy bow tie, a crisp light-blue shirt, a grey waistcoat and navy trousers',
    manner: 'organised and friendly',
  },
  lucas: {
    name: 'Lucas',
    age: 'adult',
    unlock: 'customer-service',
    look: 'a Brazilian man in his twenties with medium brown skin and short curly black hair, wearing a slim headset with a microphone, a bright teal polo shirt with a plain name badge, and black trousers',
    manner: 'helpful and upbeat',
  },

  // ---- only in scenes
  ash: {
    name: 'Ash',
    age: 'teen',
    extra: true,
    look: 'a Black British teenage boy of about fifteen with dark brown skin and a high-top fade, wearing a navy jumper over a white shirt collar, grey trousers and trainers, with a backpack on one shoulder',
    manner: 'shy but friendly',
  },
  luna: {
    name: 'Luna',
    age: 'teen',
    extra: true,
    look: 'a white teenage girl of about fourteen with fair skin and long straight brown hair, wearing an oversized cream cardigan, a T-shirt, jeans and canvas trainers',
    manner: 'dreamy and gentle',
  },
  milo: {
    name: 'Milo',
    age: 'child',
    extra: true,
    look: 'a white boy of about six with fair skin and blond curls, wearing a green dinosaur T-shirt, blue shorts and yellow wellies',
    manner: 'bouncy and excited',
  },
  zainab: {
    name: 'Zainab',
    age: 'child',
    extra: true,
    look: 'a Black girl of about eight with dark brown skin and braids with colourful beads, wearing a purple dress over leggings and trainers',
    manner: 'bold and curious',
  },
  arjun: {
    name: 'Arjun',
    age: 'child',
    extra: true,
    look: 'a South Asian boy of about seven with medium brown skin and neat side-parted black hair, wearing a red-and-white striped T-shirt, jeans and trainers',
    manner: 'thoughtful and polite',
  },
  mei: {
    name: 'Mei',
    age: 'child',
    extra: true,
    look: 'a Chinese girl of about four with light skin and a black bob with a fringe, wearing a yellow raincoat and red wellies',
    manner: 'tiny and full of wonder',
  },
} as const satisfies Record<string, CastMember>;

export type CastId = keyof typeof cast;

/** The poses that have art, by character (written by tools/characters). */
const made = art as Partial<Record<string, Pose[]>>;

export const isCastId = (value: unknown): value is CastId => typeof value === 'string' && Object.hasOwn(cast, value);

/** The poses this character has art for. Every character with art has an idle pose. */
export function posesOf(id: CastId): Pose[] {
  const list = made[id] ?? [];
  return list.includes('idle') ? list : [];
}

export const hasArt = (id: unknown): id is CastId => isCastId(id) && posesOf(id).length > 0;

/** Every character with art that visitors can choose, in roster order. */
export const choosable = (Object.keys(cast) as CastId[]).filter((id) => !(cast[id] as CastMember).extra && hasArt(id));

/** Everyone with art of a given age, for the scenes. */
export const castOfAge = (...ages: Age[]) => (Object.keys(cast) as CastId[]).filter((id) => ages.includes(cast[id].age) && hasArt(id));

/** The character a course unlocks, if any. */
export const castUnlockedBy = (course: SetId): CastId | undefined =>
  (Object.keys(cast) as CastId[]).find((id) => (cast[id] as CastMember).unlock === course);
