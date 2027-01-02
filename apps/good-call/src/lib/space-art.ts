// The picture on each space's banner: a thing, not a person, so the only character a
// visitor sees on Home is their own. Drawn for Good Call in the characters' style (one dark
// outline, flat colours, one darker shade), 200 x 200. The website and the app both use them.

import type { SpaceId } from './spaces';

const INK = '#2a2229';
const line = `stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
const thin = `fill="none" ${line}`;

export const spaceArt: Record<SpaceId, string> = {
  // Two people talking, kindly.
  relationships: `
    <path d="M60 24h92a20 20 0 0 1 20 20v52a20 20 0 0 1-20 20h-14l4 26-32-26H60a20 20 0 0 1-20-20V44a20 20 0 0 1 20-20z" fill="#fff6ea" ${line}/>
    <path d="M106 98S76 80 76 60a15.5 15.5 0 0 1 30-6 15.5 15.5 0 0 1 30 6c0 20-30 38-30 38z" fill="#ff7d92" ${line}/>
    <path d="M36 108h62a18 18 0 0 1 18 18v28a18 18 0 0 1-18 18H64l-28 20 4-20h-4a18 18 0 0 1-18-18v-28a18 18 0 0 1 18-18z" fill="#ffd25e" ${line}/>
    <g fill="${INK}"><circle cx="45" cy="140" r="6"/><circle cx="67" cy="140" r="6"/><circle cx="89" cy="140" r="6"/></g>`,

  // The sun, coming out.
  wellbeing: `
    <path d="M118 14v16M176 72h-16M160 30l-12 12M76 30l12 12" ${thin}/>
    <circle cx="118" cy="74" r="34" fill="#ffd25e" ${line}/>
    <path d="M62 172a34 34 0 0 1-4-68 44 44 0 0 1 84-4 36 36 0 0 1 4 72z" fill="#fff6ea" ${line}/>
    <path d="M100 160s-22-13-22-28a11.5 11.5 0 0 1 22-4.5 11.5 11.5 0 0 1 22 4.5c0 15-22 28-22 28z" fill="#ff7d92" ${line}/>`,

  // Your own front door key.
  living: `
    <path d="M118 96 176 154a8 8 0 0 1 0 11l-9 9-14-14-10 10-14-14 9-9-34-34z" fill="#ffd25e" ${line}/>
    <circle cx="86" cy="72" r="48" fill="#ffd25e" ${line}/>
    <circle cx="74" cy="60" r="15" fill="#fff6ea" ${line}/>
    <path d="M66 72c-20 16-30 30-32 44" ${thin}/>
    <path d="M36 112 8 138v46h56v-46z" fill="#ff7d92" ${line}/>
    <path d="M26 184v-22h20v22" fill="#fff6ea" ${line}/>`,

  // Savings, looked after.
  money: `
    <circle cx="112" cy="40" r="23" fill="#fff0b8" ${line}/>
    <path d="M118 31c-2-3-5-4-8-4-5 0-8 3-8 8v18M97 41h14M97 53h22" ${thin}/>
    <path d="M60 158v24h20l3-17h42l3 17h20v-26" fill="#e87a95" ${line}/>
    <path d="M178 116c0 32-28 52-68 52S42 148 42 120s28-48 68-48 68 18 68 44z" fill="#ff9db3" ${line}/>
    <path d="M178 110c10 0 13-8 8-13" ${thin}/>
    <path d="M58 88 50 66c12-1 22 4 28 12" fill="#ff9db3" ${line}/>
    <path d="M44 108H28a6 6 0 0 0-6 6v18a6 6 0 0 0 6 6h18" fill="#e87a95" ${line}/>
    <path d="M94 84c11-3 24-3 35 0" ${thin}/>
    <circle cx="66" cy="110" r="5.5" fill="${INK}"/>
    <path d="M31 120v6M56 136c5 5 12 6 18 4" ${thin}/>`,

  // A bag for work, and a list with everything done.
  work: `
    <path d="M70 26h82a10 10 0 0 1 10 10v84H60V36a10 10 0 0 1 10-10z" fill="#fff6ea" ${line}/>
    <path d="M94 18h34a6 6 0 0 1 6 6v12H88V24a6 6 0 0 1 6-6z" fill="#5fddb0" ${line}/>
    <path d="m74 58 6 6 10-12M104 58h42M74 82l6 6 10-12M104 82h30" ${thin}/>
    <path d="M78 110v-8a10 10 0 0 1 10-10h36a10 10 0 0 1 10 10v8" ${thin}/>
    <path d="M36 108h140a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12v-56a12 12 0 0 1 12-12z" fill="#ff9a4d" ${line}/>
    <path d="M24 134c24 14 52 20 82 20s58-6 82-20" ${thin}/>
    <path d="M96 144h20v18a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z" fill="#ffd25e" ${line}/>`,

  // A box of tools, and an idea.
  skills: `
    <path d="M100 14a34 34 0 0 1 20 61c-5 4-7 8-7 14H87c0-6-2-10-7-14a34 34 0 0 1 20-61z" fill="#ffd25e" ${line}/>
    <path d="M88 101h24M100 74V54M91 47l9 9 9-9" ${thin}/>
    <path d="M44 32 32 24M156 32l12-8M36 62H22M164 62h14" ${thin}/>
    <path d="M72 128v-8a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v8" ${thin}/>
    <path d="M32 128h136a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10v-36a10 10 0 0 1 10-10z" fill="#7db7ff" ${line}/>
    <path d="M22 152h156" ${thin}/>
    <path d="M88 142h24v20H88z" fill="#fff6ea" ${line}/>`,

  // A car from the front, with its L plate on.
  driving: `
    <path d="M36 150h26v28a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8zM138 150h26v28a8 8 0 0 1-8 8h-10a8 8 0 0 1-8-8z" fill="#5a4c56" ${line}/>
    <path d="M58 40h84a14 14 0 0 1 13 9l17 47H28l17-47a14 14 0 0 1 13-9z" fill="#7db7ff" ${line}/>
    <path d="M34 92h132a16 16 0 0 1 16 16v44a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8v-44a16 16 0 0 1 16-16z" fill="#ff7d92" ${line}/>
    <circle cx="44" cy="124" r="12" fill="#ffd25e" ${line}/>
    <circle cx="156" cy="124" r="12" fill="#ffd25e" ${line}/>
    <path d="M78 104h44v44H78z" fill="#fff6ea" ${line}/>
    <path d="M91 114v24h19" fill="none" stroke="#d3263f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,

  // The news, and what is behind it.
  media: `
    <path d="M58 44h118v112a16 16 0 0 1-16 16H58z" fill="#fff6ea" ${line}/>
    <path d="M24 76h34v80a16 16 0 0 1-34 0z" fill="#ffd25e" ${line}/>
    <path d="M42 172h118" ${thin}/>
    <path d="M76 64h42v36H76z" fill="#7db7ff" ${line}/>
    <path d="M134 68h24M134 92h24M76 118h38M76 140h30" ${thin}/>
    <circle cx="146" cy="142" r="30" fill="#5fddb0" ${line}/>
    <path d="m132 143 10 10 18-21" ${thin}/>
    <path d="M168 164l18 18" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,

  // A first stall, open.
  business: `
    <path d="M40 84h120v100H40z" fill="#fff6ea" ${line}/>
    <path d="M58 104h36v34H58z" fill="#7db7ff" ${line}/>
    <path d="M110 104h34v80h-34z" fill="#ff9a4d" ${line}/>
    <circle cx="137" cy="146" r="4" fill="${INK}"/>
    <path d="M40 30h120l20 44H20z" fill="#ff7d92" ${line}/>
    <path d="M70 30h30v44H60zM100 30h30l10 44h-40z" fill="#fff6ea" ${line}/>
    <path d="M20 74h40a20 20 0 0 1-40 0zM60 74h40a20 20 0 0 1-40 0zM100 74h40a20 20 0 0 1-40 0zM140 74h40a20 20 0 0 1-40 0z" fill="#ffd25e" ${line}/>
    <path d="M52 156h46v28H52z" fill="#5fddb0" ${line}/>
    <path d="M14 184h172" ${thin}/>`,

  // Building something up, a piece at a time.
  parenting: `
    <path d="M32 114h66v70H32z" fill="#7db7ff" ${line}/>
    <path d="M104 114h66v70h-66z" fill="#ffd25e" ${line}/>
    <path d="M68 40h66v70H68z" fill="#8fe0b8" ${line}/>
    <path d="M101 90S85 81 85 70a8.5 8.5 0 0 1 16-4 8.5 8.5 0 0 1 16 4c0 11-16 20-16 20z" fill="#fff6ea" ${line}/>
    <circle cx="65" cy="149" r="16" fill="#fff6ea" ${line}/>
    <path d="m137 130 6 12 13 2-9.5 9 2.5 13-12-6-12 6 2.5-13-9.5-9 13-2z" fill="#fff6ea" ${line}/>
    <path d="M101 40V24M101 24c-2-9 4-14 13-14 0 9-4 14-13 14z" fill="#5fc08f" ${line}/>`,

  // A balance, level.
  equality: `
    <path d="M94 44h12v124H94z" fill="#ffd25e" ${line}/>
    <path d="M64 186c0-12 12-20 36-20s36 8 36 20z" fill="#ffb84d" ${line}/>
    <path d="M28 60h144" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <path d="M28 60h144" stroke="#ffd25e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="38" r="13" fill="#ff9db3" ${line}/>
    <path d="m42 62-24 58M42 62l24 58M158 62l-24 58M158 62l24 58" ${thin}/>
    <circle cx="42" cy="103" r="15" fill="#5fddb0" ${line}/>
    <path d="M145 90h26v26h-26z" fill="#7db7ff" ${line}/>
    <path d="M10 118h64c0 18-14 28-32 28s-32-10-32-28zM126 118h64c0 18-14 28-32 28s-32-10-32-28z" fill="#fff6ea" ${line}/>`,
};

/** A recap: something coming round again. */
export const RECAP_ICON = '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 3.5v4h-4"/>';

/** Drawings that belong to no space. */
export const art = {
  // A present, with something about to come out.
  surprise: `
    <path d="M38 98h124v84a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8z" fill="#fff6ea" ${line}/>
    <path d="M86 98h28v92H86z" fill="#ff7d92" ${line}/>
    <path d="M22 78a6 6 0 0 1 6-6h144a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="#ffd25e" ${line}/>
    <path d="M100 72C70 74 48 62 52 44s34-14 48 28zM100 72c30 2 52-10 48-28s-34-14-48 28z" fill="#ff7d92" ${line}/>
    <path d="M100 30V12M70 24 60 10M130 24l10-14" ${thin}/>`,

  // Five kinds of question.
  mix: `
    <path d="M28 26h62a8 8 0 0 1 8 8v56a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z" fill="#ffd25e" ${line}/>
    <path d="M42 62l12 12 22-26" ${thin}/>
    <circle cx="148" cy="60" r="37" fill="#ff7d92" ${line}/>
    <path d="M148 42v36M130 60h36" ${thin}/>
    <path d="M59 114l42 72H17z" fill="#5fddb0" ${line}/>
    <path d="M118 116h60a8 8 0 0 1 8 8v54a8 8 0 0 1-8 8h-60a8 8 0 0 1-8-8v-54a8 8 0 0 1 8-8z" fill="#fff6ea" ${line}/>
    <path d="M126 172v-14M148 172v-28M170 172v-42" ${thin}/>`,

  // A cup, for having a go.
  challenge: `
    <path d="M58 40H36c-6 0-10 4-10 10 0 24 14 40 40 42M142 40h22c6 0 10 4 10 10 0 24-14 40-40 42" ${thin}/>
    <path d="M54 22h92v52c0 30-18 50-46 50S54 104 54 74z" fill="#fff6ea" ${line}/>
    <path d="M100 44l8.5 17.2 19 2.8-13.7 13.4 3.2 18.9-17-8.9-17 8.9 3.2-18.9L72.5 64l19-2.8z" fill="#ffd25e" ${line}/>
    <path d="M88 122h24v28H88z" fill="#ffd25e" ${line}/>
    <path d="M62 150h76a8 8 0 0 1 8 8v26H54v-26a8 8 0 0 1 8-8z" fill="#ff7d92" ${line}/>`,

  // The top of a hill, with more ahead.
  journey: `
    <path d="M4 190c22-54 44-84 66-84 26 0 38 48 60 48 16 0 26-20 38-20 12 0 22 22 28 56z" fill="#5fbb8e" ${line}/>
    <path d="M70 106V24" ${thin}/>
    <path d="M70 26c18-10 34 8 56-2v42c-22 10-38-8-56 2z" fill="#ffd25e" ${line}/>
    <path d="M58 188c6-14 20-16 18-30s-14-14-8-28" fill="none" stroke="#fff6ea" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 15"/>`,

  // Home, with someone in.
  parents: `
    <path d="M36 92h128v90a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="#fff6ea" ${line}/>
    <path d="M136 34h20v36h-20z" fill="#ffb84d" ${line}/>
    <path d="M14 98 94 28a9 9 0 0 1 12 0l80 70-12 14-74-64-74 64z" fill="#ff7d92" ${line}/>
    <path d="M100 162s-30-16-30-37a16 16 0 0 1 30-8 16 16 0 0 1 30 8c0 21-30 37-30 37z" fill="#ffd25e" ${line}/>`,

  // Books, and a cap on top.
  schools: `
    <path d="M26 156h140a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H26z" fill="#7db7ff" ${line}/>
    <path d="M38 122h140v34H38a8 8 0 0 1-8-8v-18a8 8 0 0 1 8-8z" fill="#ffd25e" ${line}/>
    <path d="M44 156v34M160 122v34" ${thin}/>
    <path d="M58 66v32c0 10 18 18 42 18s42-8 42-18V66z" fill="#2f9c74" ${line}/>
    <path d="M100 22 14 58l86 36 86-36z" fill="#5fbb8e" ${line}/>
    <path d="M168 66v36" ${thin}/>
    <circle cx="168" cy="106" r="7" fill="#ff7d92" ${line}/>`,
} as const;
