// The picture for each group of modules and each section, on Search and at the top of its
// card: one thing that says what the group is about. Drawn for Good Call in the same style
// as the spaces' own pictures (src/lib/space-art.ts), 200 x 200, for the website and the app.

import type { SetId } from './site';

const INK = '#2a2229';
const line = `stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
const thin = `fill="none" ${line}`;

export const groupArt: Record<SetId, string> = {
  // Something to share.
  friendship: `
    <path d="M88 112V28a84 84 0 1 0 84 84z" fill="#ffd25e" ${line}/>
    <circle cx="54" cy="88" r="13" fill="#ff7d92" ${line}/>
    <circle cx="66" cy="146" r="13" fill="#ff7d92" ${line}/>
    <circle cx="124" cy="142" r="13" fill="#5fddb0" ${line}/>
    <path d="M110 90V14a76 76 0 0 1 76 76z" fill="#ffd25e" ${line}/>
    <circle cx="136" cy="62" r="11" fill="#ff7d92" ${line}/>`,

  // A flower, taller than last year.
  growing: `
    <path d="M122 14h48a8 8 0 0 1 8 8v156a8 8 0 0 1-8 8h-48z" fill="#ffd25e" ${line}/>
    <path d="M122 46h22M122 74h14M122 102h22M122 130h14M122 158h22" ${thin}/>
    <path d="M62 152V76" ${thin}/>
    <path d="M62 128c-22 2-36-8-38-28 22-2 36 8 38 28zM62 112c2-18 16-28 38-28 0 20-14 30-38 28z" fill="#5fddb0" ${line}/>
    <circle cx="62" cy="50" r="32" fill="#ff7d92" ${line}/>
    <circle cx="62" cy="50" r="13" fill="#fff6ea" ${line}/>
    <path d="M30 152h64l-9 34H39z" fill="#ff9a4d" ${line}/>`,

  // A door, open, with the light on.
  arriving: `
    <path d="M70 184V30a14 14 0 0 1 14-14h72a14 14 0 0 1 14 14v154z" fill="#ffd25e" ${line}/>
    <path d="M70 26 22 46v138h48z" fill="#7db7ff" ${line}/>
    <circle cx="57" cy="112" r="5" fill="${INK}"/>
    <path d="M10 186h180" ${thin}/>
    <path d="M110 132v-8a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v8" ${thin}/>
    <path d="M98 132h56a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H98a8 8 0 0 1-8-8v-36a8 8 0 0 1 8-8z" fill="#ff7d92" ${line}/>
    <path d="M108 132v52M144 132v52" ${thin}/>`,

  // The piece that fits.
  thinking: `
    <path d="M22 62h42a20 20 0 1 1 40 0h42v40a20 20 0 1 0 0 40v42H22z" fill="#7db7ff" ${line}/>
    <path d="M58 118l17 17 32-36" ${thin}/>
    <circle cx="160" cy="44" r="28" fill="#ffd25e" ${line}/>
    <path d="M152 37c1-5 4-8 9-8 5 0 9 3 9 8 0 7-9 7-9 14" ${thin}/>
    <circle cx="161" cy="60" r="3.4" fill="${INK}"/>`,

  // A question, and a clear yes.
  consent: `
    <path d="M40 26h120a18 18 0 0 1 18 18v78a18 18 0 0 1-18 18h-46l-34 34v-34H40a18 18 0 0 1-18-18V44a18 18 0 0 1 18-18z" fill="#fff6ea" ${line}/>
    <circle cx="100" cy="83" r="36" fill="#5fddb0" ${line}/>
    <path d="m82 84 13 13 24-28" ${thin}/>`,

  // Two drinks, one table.
  dating: `
    <path d="M22 78h62v52a24 24 0 0 1-24 24H46a24 24 0 0 1-24-24z" fill="#ff7d92" ${line}/>
    <path d="M84 90h8a14 14 0 0 1 0 30h-8" ${thin}/>
    <path d="M116 78h62v52a24 24 0 0 1-24 24h-14a24 24 0 0 1-24-24z" fill="#ffd25e" ${line}/>
    <path d="M100 54S76 40 76 26a12 12 0 0 1 24-5 12 12 0 0 1 24 5c0 14-24 28-24 28z" fill="#fff6ea" ${line}/>
    <path d="M12 174h176" ${thin}/>`,

  // A page, looked at closely.
  facts: `
    <path d="M34 20h86l26 26v124H34z" fill="#fff6ea" ${line}/>
    <path d="M120 20v26h26" ${thin}/>
    <path d="M54 62h50M54 84h36M54 106h26" ${thin}/>
    <path d="M140 146l36 36" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
    <circle cx="114" cy="122" r="38" fill="#7db7ff" ${line}/>
    <path d="m98 123 11 12 21-24" ${thin}/>`,

  // A machine with a lot to say.
  machines: `
    <path d="M100 44V22" ${thin}/>
    <circle cx="100" cy="18" r="9" fill="#ff7d92" ${line}/>
    <path d="M44 44h112a18 18 0 0 1 18 18v66a18 18 0 0 1-18 18h-36l-26 32v-32H44a18 18 0 0 1-18-18V62a18 18 0 0 1 18-18z" fill="#7db7ff" ${line}/>
    <circle cx="72" cy="88" r="13" fill="#fff6ea" ${line}/>
    <circle cx="128" cy="88" r="13" fill="#fff6ea" ${line}/>
    <path d="M78 120c12 9 32 9 44 0" ${thin}/>
    <path d="M26 82H12v28h14M174 82h14v28h-14" ${thin}/>`,

  // A book you open yourself, and it grows.
  learning: `
    <path d="M100 96V52" ${thin}/>
    <path d="M100 62c0-22 14-36 42-38 0 26-16 40-42 38zM100 76c0-18-12-30-36-32 0 22 14 34 36 32z" fill="#5fddb0" ${line}/>
    <path d="M20 98h62c10 0 18 6 18 14v68c0-8-8-12-18-12H20z" fill="#fff6ea" ${line}/>
    <path d="M180 98h-62c-10 0-18 6-18 14v68c0-8 8-12 18-12h62z" fill="#ffd25e" ${line}/>
    <path d="M38 120h42M38 142h32M120 120h42M120 142h28" ${thin}/>`,

  // A page being put together, piece by piece.
  building: `
    <path d="M22 34h132a8 8 0 0 1 8 8v110H30a16 16 0 0 1-16-16V42a8 8 0 0 1 8-8z" fill="#fff6ea" ${line}/>
    <path d="M14 42a8 8 0 0 1 8-8h132a8 8 0 0 1 8 8v20H14z" fill="#7db7ff" ${line}/>
    <path d="M32 48v.1M48 48v.1M64 48v.1" ${thin}/>
    <path d="m54 86-18 20 18 20M86 86l18 20-18 20" ${thin}/>
    <path d="M122 104h60a6 6 0 0 1 6 6v66a6 6 0 0 1-6 6h-60a6 6 0 0 1-6-6v-66a6 6 0 0 1 6-6z" fill="#ff9a4d" ${line}/>
    <path d="m134 144 12 12 24-28" ${thin}/>`,

  // A learner's plate, tied on.
  learner: `
    <path d="M40 34h120a12 12 0 0 1 12 12v112a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z" fill="#fff6ea" ${line}/>
    <path d="M78 62v76h54" fill="none" stroke="#d3263f" stroke-width="22" stroke-linecap="square"/>
    <path d="M58 34V16M142 34V16" ${thin}/>
    <circle cx="160" cy="160" r="26" fill="#5fddb0" ${line}/>
    <path d="m148 161 9 9 16-19" ${thin}/>`,

  // A limit, on its post.
  rules: `
    <path d="M100 120v68" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
    <circle cx="100" cy="76" r="62" fill="#ff5b6e" ${line}/>
    <circle cx="100" cy="76" r="43" fill="#fff6ea" ${line}/>
    <path d="M74 62c2-10 22-10 22 3 0 8-7 10-13 10 7 0 15 3 15 12 0 14-24 14-26 3M108 75c0-12 4-21 13-21s13 9 13 21-4 21-13 21-13-9-13-21z" ${thin}/>
    <path d="M64 188h72" ${thin}/>`,

  // A warning, and a set of lights.
  signs: `
    <path d="M78 34a10 10 0 0 1 17 0l56 98a10 10 0 0 1-9 15H31a10 10 0 0 1-9-15z" fill="#ffd25e" ${line}/>
    <path d="M86 70v36M86 124v1" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M86 147v40" ${thin}/>
    <path d="M140 76h36a8 8 0 0 1 8 8v84a8 8 0 0 1-8 8h-36a8 8 0 0 1-8-8V84a8 8 0 0 1 8-8z" fill="#5a4c56" ${line}/>
    <circle cx="158" cy="97" r="10" fill="#ff7d92"/><circle cx="158" cy="126" r="10" fill="#ffd25e"/><circle cx="158" cy="155" r="10" fill="#5fddb0"/>`,

  // A zebra crossing, and its light.
  people: `
    <path d="M14 126h172l10 56H4z" fill="#5a4c56" ${line}/>
    <path d="M36 134h18l-5 40H26zM76 134h18l-2 40H70zM116 134h18l6 40h-22zM154 134h16l10 40h-20z" fill="#fff6ea"/>
    <path d="M150 54v72" stroke="${INK}" stroke-width="16"/><path d="M150 62v14M150 90v14" stroke="#fff6ea" stroke-width="8"/>
    <circle cx="150" cy="38" r="22" fill="#ff9a4d" ${line}/>
    <circle cx="66" cy="34" r="17" fill="#ffd25e" ${line}/>
    <path d="M66 52v34M66 86l-18 40M66 86l20 38M66 60 44 78M66 60l24 14" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,

  // A ball, rolling out from behind a parked car.
  hazards: `
    <path d="M10 150h180" ${thin}/>
    <path d="M20 134v-32l20-8 22-36h62a10 10 0 0 1 9 6l14 32v38z" fill="#7db7ff" ${line}/>
    <path d="M66 70h22v24H52zM100 70h18l10 24h-28z" fill="#fff6ea" ${line}/>
    <circle cx="50" cy="136" r="17" fill="#5a4c56" ${line}/><circle cx="118" cy="136" r="17" fill="#5a4c56" ${line}/>
    <circle cx="164" cy="158" r="22" fill="#ff7d92" ${line}/>
    <path d="M146 146c10 6 24 6 36 0M150 174c6-8 22-10 30-2" ${thin}/>
    <path d="M176 40v34M176 92v1" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`,

  // A plaster, and something for the pain.
  health: `
    <path d="M26 118 112 32a30 30 0 0 1 42 42L68 160a30 30 0 0 1-42-42z" fill="#ffd9b8" ${line}/>
    <path d="m64 80 42 42 24-24-42-42z" fill="#fff6ea" ${line}/>
    <g fill="${INK}"><circle cx="85" cy="84" r="4"/><circle cx="97" cy="96" r="4"/><circle cx="98" cy="74" r="4"/><circle cx="110" cy="86" r="4"/></g>
    <path d="M118 138h50a20 20 0 0 1 0 40h-50a20 20 0 0 1 0-40z" fill="#ff7d92" ${line}/>
    <path d="M143 138h25a20 20 0 0 1 0 40h-25z" fill="#fff6ea" ${line}/>`,

  // Something good, in a pan.
  kitchen: `
    <path d="M60 70c-12-14 12-22 0-38M92 70c-12-14 12-22 0-38M124 70c-12-14 12-22 0-38" ${thin}/>
    <path d="M146 110h42a8 8 0 0 1 0 16h-42z" fill="#5a4c56" ${line}/>
    <path d="M22 92h134v36a40 40 0 0 1-40 40H62a40 40 0 0 1-40-40z" fill="#ff7d92" ${line}/>
    <path d="M14 92h150" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
    <path d="M40 116v10a22 22 0 0 0 12 20" fill="none" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/>`,

  // A house, with the light on.
  house: `
    <path d="M140 54V28h20v42" fill="#e87a95" ${line}/>
    <path d="M36 176V82l64-54 64 54v94z" fill="#fff6ea" ${line}/>
    <path d="M14 98 100 26l86 72" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M14 98 100 26l86 72" fill="none" stroke="#ff7d92" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M54 110h40v36H54z" fill="#ffd25e" ${line}/><path d="M74 110v36M54 128h40" ${thin}/>
    <path d="M114 176v-56a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v56z" fill="#7db7ff" ${line}/><circle cx="138" cy="146" r="4" fill="${INK}"/>`,

  // A suitcase that has been places.
  travel: `
    <path d="M74 52V34a12 12 0 0 1 12-12h28a12 12 0 0 1 12 12v18" ${thin}/>
    <path d="M36 52h128a16 16 0 0 1 16 16v86a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16V68a16 16 0 0 1 16-16z" fill="#ff9a4d" ${line}/>
    <path d="M52 52v118M148 52v118" ${thin}/>
    <circle cx="100" cy="110" r="30" fill="#7db7ff" ${line}/>
    <path d="M70 110h60M100 80c14 16 14 44 0 60M100 80c-14 16-14 44 0 60" ${thin}/>
    <path d="M44 170v10M156 170v10" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`,

  // A judge's hammer.
  law: `
    <path d="m92 92 76 62a11 11 0 0 1-15 16L84 102z" fill="#ffd25e" ${line}/>
    <path d="m38 84 50-50 42 42-50 50z" fill="#c98a5a" ${line}/>
    <path d="m26 82 14-12 50 50-12 14zM78 30l14-12 50 50-12 14z" fill="#e0a877" ${line}/>
    <path d="M20 164h74a8 8 0 0 1 8 8v10H12v-10a8 8 0 0 1 8-8z" fill="#5a4c56" ${line}/>`,

  // The world, with something growing on it.
  planet: `
    <circle cx="94" cy="112" r="72" fill="#7db7ff" ${line}/>
    <path d="M34 84c18-4 24 8 38 6 14-3 10-18 26-20 10-1 16 6 14 16-3 14-18 12-20 24-2 11 10 14 8 26-2 13-18 14-26 26-4 6-8 10-12 12A72 72 0 0 1 34 84z" fill="#5fddb0" ${line}/>
    <path d="M128 122c10-6 22-4 34 2a72 72 0 0 1-30 50c-10-6-6-16-10-26-3-10-4-20 6-26z" fill="#5fddb0" ${line}/>
    <path d="M118 52V24" ${thin}/>
    <path d="M118 34c2-18 16-24 36-22 0 18-14 28-36 22z" fill="#ffd25e" ${line}/>
    <path d="M118 46c-4-14-16-18-32-14 2 14 14 22 32 14z" fill="#ff7d92" ${line}/>`,

  // A page about one person, and a pen.
  applying: `
    <path d="M30 18h92l26 26v138H30z" fill="#fff6ea" ${line}/>
    <path d="M122 18v26h26" ${thin}/>
    <path d="M46 40h40v42H46z" fill="#7db7ff" ${line}/>
    <circle cx="66" cy="55" r="8" fill="#ffd25e" ${line}/>
    <path d="M53 81a13 13 0 0 1 26 0" fill="#ff7d92" ${line}/>
    <path d="M100 62h26M46 104h78M46 126h78M46 148h40" ${thin}/>
    <path d="m108 166 58-62 16 15-58 62-22 7z" fill="#ffd25e" ${line}/>
    <path d="m156 115 16 15" ${thin}/>`,

  // Steps up, and a flag at the top.
  progress: `
    <path d="M14 178v-32h44v-34h44V78h44v100z" fill="#7db7ff" ${line}/>
    <path d="M58 146v32M102 112v66" ${thin}/>
    <path d="M124 78V18" ${thin}/>
    <path d="M124 20h50l-12 16 12 16h-50z" fill="#ff7d92" ${line}/>
    <path d="M26 146h20M70 112h20" fill="none" stroke="#fff6ea" stroke-width="5" stroke-linecap="round" transform="translate(0 12)"/>
    <path d="M168 178v-62" ${thin}/>
    <path d="m154 130 14-16 14 16" ${thin}/>`,

  // A wheel, and something to fix it with.
  car: `
    <circle cx="88" cy="106" r="74" fill="#5a4c56" ${line}/>
    <circle cx="88" cy="106" r="46" fill="#d9e2e6" ${line}/>
    <circle cx="88" cy="106" r="13" fill="#ffd25e" ${line}/>
    <path d="M88 60v33M88 119v33M42 106h33M101 106h33" ${thin}/>
    <path d="m122 150 44-44a22 22 0 0 1 20-34l-12 14 6 12 14 2 2-4a22 22 0 0 1-26 22l-36 46a9 9 0 0 1-12-14z" fill="#ff7d92" ${line}/>`,

  // The triangle that goes out behind a car, and a cone.
  trouble: `
    <path d="M70 34a10 10 0 0 1 17 0l54 94a10 10 0 0 1-9 15H25a10 10 0 0 1-9-15z" fill="#ff5b6e" ${line}/>
    <path d="M78 74 50 122h57z" fill="#fff6ea" ${line}/>
    <path d="M40 143v22M118 143v22M26 166h108" ${thin}/>
    <path d="M150 84h14l24 88h-62z" fill="#ff9a4d" ${line}/>
    <path d="M143 110h28l6 24h-41z" fill="#fff6ea" ${line}/>
    <path d="M114 176h82" ${thin}/>`,

  // The steering wheel, with a star in the middle.
  better: `
    <circle cx="100" cy="102" r="84" fill="#5a4c56" ${line}/>
    <circle cx="100" cy="102" r="60" fill="#cfeefb" ${line}/>
    <path d="M42 92c36-16 80-16 116 0l-4 22c-14 0-26 6-30 20l-6 26H82l-6-26c-4-14-16-20-30-20z" fill="#5a4c56" ${line}/>
    <path d="m100 82 7.5 15.2 16.8 2.4-12.1 11.9 2.8 16.7-15-7.9-15 7.9 2.8-16.7-12.1-11.9 16.8-2.4z" fill="#ffd25e" ${line}/>`,

  // A magnet for your attention.
  influence: `
    <path d="M40 88a60 60 0 0 1 120 0v62h-38V90a22 22 0 0 0-44 0v60H40z" fill="#ff7d92" ${line}/>
    <path d="M40 120h38v32H40zM122 120h38v32h-38z" fill="#fff6ea" ${line}/>
    <path d="M59 168v14M100 160v22M141 168v14" ${thin}/>
    <path d="M22 60 10 50M178 60l12-10M100 14V4" ${thin}/>`,

  // Two halves of one head, and no two lines the same.
  brains: `
    <path d="M96 34c-16-14-42-8-46 12-20 2-30 22-20 38-14 12-12 36 6 44 0 20 22 32 38 24 6 8 16 8 22 2z" fill="#ff7d92" ${line}/>
    <path d="M104 34c16-14 42-8 46 12 20 2 30 22 20 38 14 12 12 36-6 44 0 20-22 32-38 24-6 8-16 8-22 2z" fill="#5fddb0" ${line}/>
    <path d="M100 30v134" ${thin}/>
    <path d="M72 60c-12 0-16 10-10 18M50 100c10-4 20 2 20 12M78 128c-8-2-16 2-18 10" ${thin}/>
    <path d="M124 58h22v20M122 100l16-10 14 12M130 142v-14h18" ${thin}/>`,

  // A ball of thread, coming undone.
  mind: `
    <circle cx="86" cy="92" r="62" fill="#ff9db3" ${line}/>
    <path d="M36 66c30-20 72-18 100 8M28 96c34-22 84-20 118 8M36 128c26-20 68-20 98 2M66 36c-18 34-18 78 2 114M104 34c18 34 18 78 2 114" ${thin}/>
    <path d="M128 138c14 20 34 34 52 20s-2-38-16-24 2 44 26 38" ${thin}/>`,

  // The moon, and something to move in.
  body: `
    <path d="M150 74A54 54 0 1 1 90 14a42 42 0 0 0 60 60z" fill="#ffd25e" ${line}/>
    <path d="M22 112c12 10 28 8 40-6l40 30 46 12c18 4 30 16 30 34H22z" fill="#5fddb0" ${line}/>
    <path d="M22 160h154" ${thin}/>
    <path d="M78 120l-12 14M94 132l-12 14" ${thin}/>`,

  // Something to hold on to.
  talking: `
    <circle cx="100" cy="100" r="82" fill="#fff6ea" ${line}/>
    <path d="M58 30a82 82 0 0 1 84 0l-22 38a38 38 0 0 0-40 0zM170 58a82 82 0 0 1 0 84l-38-22a38 38 0 0 0 0-40zM142 170a82 82 0 0 1-84 0l22-38a38 38 0 0 0 40 0zM30 142a82 82 0 0 1 0-84l38 22a38 38 0 0 0 0 40z" fill="#ff7d92" ${line}/>
    <circle cx="100" cy="100" r="38" fill="#7db7ff" ${line}/>`,

  // A first aid box.
  aid: `
    <path d="M70 58V44a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v14" ${thin}/>
    <path d="M32 58h136a14 14 0 0 1 14 14v90a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14V72a14 14 0 0 1 14-14z" fill="#ff7d92" ${line}/>
    <circle cx="100" cy="117" r="42" fill="#fff6ea" ${line}/>
    <path d="M90 90h20v17h17v20h-17v17H90v-17H73v-20h17z" fill="#5fddb0" ${line}/>`,

  // A post with a sign each way.
  routes: `
    <path d="M92 20h16v166H92z" fill="#ff9a4d" ${line}/>
    <path d="M64 34h88l28 24-28 24H64z" fill="#ffd25e" ${line}/>
    <path d="M136 94H48l-28 24 28 24h88z" fill="#5fddb0" ${line}/>
    <path d="M84 58h52M64 118h52" ${thin}/>
    <path d="M62 186h76" ${thin}/>`,

  // An idea, taking root.
  starting: `
    <path d="M70 126c0-20-26-30-26-62a56 56 0 0 1 112 0c0 32-26 42-26 62z" fill="#ffd25e" ${line}/>
    <path d="M100 124V84M100 92c-2-18-14-26-30-26 0 18 12 28 30 26zM100 84c2-16 12-24 28-24 0 16-10 26-28 24z" fill="#5fddb0" ${line}/>
    <path d="M70 126h60v22H70z" fill="#fff6ea" ${line}/>
    <path d="M78 148h44l-6 22H84z" fill="#fff6ea" ${line}/>
    <path d="M92 184h16" ${thin}/>`,

  // An order, packed and ready.
  running: `
    <path d="M22 66l78-36 78 36v88l-78 36-78-36z" fill="#ff9a4d" ${line}/>
    <path d="M22 66l78 36 78-36M100 102v88" ${thin}/>
    <path d="M60 48l78 36v34l24-11V73L84 37z" fill="#fff6ea" ${line}/>
    <circle cx="58" cy="134" r="24" fill="#5fddb0" ${line}/>
    <path d="m47 135 8 8 14-17" ${thin}/>`,

  // The long way up, and a flag at the top.
  lasting: `
    <path d="M10 180l58-92 30 44 34-72 58 120z" fill="#7db7ff" ${line}/>
    <path d="M132 60l-19 40 14 10 12-10 12 12 8-10z" fill="#fff6ea" ${line}/>
    <path d="M132 60V16" ${thin}/>
    <path d="M132 16h40l-10 14 10 14h-40z" fill="#ff7d92" ${line}/>
    <path d="M44 180c10-24 40-18 50-34s26-10 32-28" fill="none" stroke="#fff6ea" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>`,

  // A phone, with a lock on it.
  online: `
    <path d="M58 12h84a16 16 0 0 1 16 16v144a16 16 0 0 1-16 16H58a16 16 0 0 1-16-16V28a16 16 0 0 1 16-16z" fill="#7db7ff" ${line}/>
    <path d="M56 34h88v128H56z" fill="#fff6ea" ${line}/>
    <path d="M82 92V78a18 18 0 0 1 36 0v14" ${thin}/>
    <path d="M72 92h56v42H72z" fill="#ffd25e" ${line}/>
    <path d="M100 108v10" ${thin}/>`,

  // Speaking up.
  respect: `
    <path d="M40 78h34v56H40a18 18 0 0 1-18-18V96a18 18 0 0 1 18-18z" fill="#ff7d92" ${line}/>
    <path d="M74 78l74-42v140l-74-42z" fill="#ffd25e" ${line}/>
    <path d="M48 134h28l10 44H62z" fill="#e8607a" ${line}/>
    <path d="M168 84c8 12 8 32 0 44" ${thin}/>`,

  // A laptop, closed to anyone else.
  porn: `
    <path d="M42 34h116a10 10 0 0 1 10 10v92H32V44a10 10 0 0 1 10-10z" fill="#7db7ff" ${line}/>
    <path d="M12 136h176v12a18 18 0 0 1-18 18H30a18 18 0 0 1-18-18z" fill="#fff6ea" ${line}/>
    <path d="M56 86c22-30 66-30 88 0-22 30-66 30-88 0z" fill="#fff6ea" ${line}/>
    <circle cx="100" cy="86" r="11" fill="${INK}"/>
    <path d="M64 118 136 54" ${thin}/>`,

  // A message, on a hook.
  scams: `
    <path d="M26 84h128a8 8 0 0 1 8 8v84a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8V92a8 8 0 0 1 8-8z" fill="#fff6ea" ${line}/>
    <path d="m22 90 68 54 68-54" ${thin}/>
    <path d="M124 14v92a26 26 0 0 1-52 0l-14 14" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M124 14v92a26 26 0 0 1-52 0l-14 14" fill="none" stroke="#ff7d92" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="124" cy="16" r="12" fill="#ffd25e" ${line}/>`,

  // Coins, piling up faster than they should.
  earning: `
    <path d="M18 146h52v36H18z" fill="#ffd25e" ${line}/>
    <path d="M74 110h52v72H74z" fill="#ffb84d" ${line}/>
    <path d="M130 70h52v112h-52z" fill="#ffd25e" ${line}/>
    <path d="M18 164h52M74 134h52M74 158h52M130 98h52M130 126h52M130 154h52" ${thin}/>
    <path d="M24 96 92 34M92 34H62M92 34v30" ${thin}/>`,

  // A parcel, and an arrow that goes back.
  buying: `
    <path d="M28 74h112v100a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12z" fill="#ffb84d" ${line}/>
    <path d="M28 74l16-32h80l16 32z" fill="#ffd25e" ${line}/>
    <path d="M70 42h28v62H70z" fill="#fff6ea" ${line}/>
    <circle cx="140" cy="136" r="42" fill="#5fddb0" ${line}/>
    <path d="M122 128h26a14 14 0 0 1 0 28h-16M134 114l-14 14 14 14" ${thin}/>`,

  // A jar for each job.
  budgeting: `
    <path d="M46 28h108v24H46z" fill="#7db7ff" ${line}/>
    <path d="M52 52h96c18 14 24 28 24 48v64a22 22 0 0 1-22 22H50a22 22 0 0 1-22-22v-64c0-20 6-34 24-48z" fill="#fff6ea" ${line}/>
    <path d="M29 122h142v42a22 22 0 0 1-22 22H51a22 22 0 0 1-22-22z" fill="#ffd25e" ${line}/>
    <circle cx="74" cy="112" r="17" fill="#ffb84d" ${line}/>
    <circle cx="118" cy="104" r="17" fill="#ffd25e" ${line}/>
    <path d="M56 156h88" ${thin}/>`,

  // A front door, and the key to it.
  renting: `
    <path d="M34 92v88h118V92" fill="#fff6ea" ${line}/>
    <path d="M18 98 93 30l75 68" ${thin}/>
    <path d="M34 90 93 37l59 53z" fill="#ff9a4d" ${line}/>
    <path d="M72 180v-46a21 21 0 0 1 42 0v46z" fill="#7db7ff" ${line}/>
    <circle cx="146" cy="132" r="23" fill="#ffd25e" ${line}/>
    <circle cx="146" cy="132" r="7" fill="#fff6ea" ${line}/>
    <path d="M146 155v36M146 176h14M146 190h14" ${thin}/>`,

  // A microphone, and your turn.
  interview: `
    <path d="M100 14a34 34 0 0 1 34 34v44a34 34 0 0 1-68 0V48a34 34 0 0 1 34-34z" fill="#ff7d92" ${line}/>
    <path d="M66 54h30M66 78h30" ${thin}/>
    <path d="M42 86v8a58 58 0 0 0 116 0v-8M100 152v30M66 184h68" ${thin}/>`,

  // A form, and a pencil.
  'work-tests': `
    <path d="M42 30h92a10 10 0 0 1 10 10v136a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10z" fill="#fff6ea" ${line}/>
    <path d="M66 16h44a6 6 0 0 1 6 6v20H60V22a6 6 0 0 1 6-6z" fill="#5fddb0" ${line}/>
    <path d="m52 76 9 9 14-17M92 78h30M52 116l9 9 14-17M92 118h18" ${thin}/>
    <path d="m172 70 16 16-66 68-24 8 8-24z" fill="#ffd25e" ${line}/>`,

  // A desk lamp, and things filed.
  administrator: `
    <path d="M16 132h112v50H16z" fill="#ff9a4d" ${line}/>
    <path d="M24 96h96v36H24z" fill="#fff6ea" ${line}/>
    <path d="M58 158h28M44 114h56" ${thin}/>
    <path d="M160 182V92l-34-32" ${thin}/>
    <path d="M136 184h48" ${thin}/>
    <path d="M94 62c0-26 20-44 46-44l10 34-32 30z" fill="#ffd25e" ${line}/>`,

  // A headset, ready to listen.
  'customer-service': `
    <path d="M34 112V96a66 66 0 0 1 132 0v16" ${thin}/>
    <path d="M22 100h34v54H40a18 18 0 0 1-18-18z" fill="#ff9a4d" ${line}/>
    <path d="M144 100h34v36a18 18 0 0 1-18 18h-16z" fill="#ff9a4d" ${line}/>
    <path d="M160 154c0 18-14 26-34 26" ${thin}/>
    <path d="M92 168h30a8 8 0 0 1 8 8v2a8 8 0 0 1-8 8H92a8 8 0 0 1-8-8v-2a8 8 0 0 1 8-8z" fill="#ffd25e" ${line}/>`,

  // What was agreed, signed.
  rights: `
    <path d="M36 16h86l40 40v120a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10V26a10 10 0 0 1 10-10z" fill="#fff6ea" ${line}/>
    <path d="M122 16v40h40" fill="#7db7ff" ${line}/>
    <path d="M50 60h44M50 86h84M50 112h84M50 152c10-16 18-12 18 0 10-14 20-12 22 0" ${thin}/>
    <circle cx="150" cy="150" r="28" fill="#5fddb0" ${line}/>
    <path d="m138 151 9 9 16-19" ${thin}/>`,

  // An open book, with a place kept.
  study: `
    <path d="M100 58C80 40 52 34 14 36v118c38-2 66 4 86 22 20-18 48-24 86-22V36c-38-2-66 4-86 22z" fill="#fff6ea" ${line}/>
    <path d="M100 58v116" ${thin}/>
    <path d="M36 70c16 0 30 3 42 9M36 96c16 0 30 3 42 9M36 122c16 0 30 3 42 9M122 104c12-6 26-8 42-8M122 130c12-6 26-8 42-8" ${thin}/>
    <path d="M132 22h30v56l-15-13-15 13z" fill="#ff7d92" ${line}/>`,

  // A bottle.
  'parent-newborn': `
    <path d="M84 30c0-10 6-18 16-18s16 8 16 18v14H84z" fill="#ffb84d" ${line}/>
    <path d="M64 44h72v22H64z" fill="#ffd25e" ${line}/>
    <path d="M62 66h76c8 10 12 20 12 34v66a20 20 0 0 1-20 20H70a20 20 0 0 1-20-20v-66c0-14 4-24 12-34z" fill="#fff6ea" ${line}/>
    <path d="M50 116h100v50a20 20 0 0 1-20 20H70a20 20 0 0 1-20-20z" fill="#cfe4ff" ${line}/>
    <path d="M122 94h28M122 138h28M122 160h28" ${thin}/>`,

  // A rattle.
  'parent-baby': `
    <path d="m112 104 52 60" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
    <path d="m112 104 52 60" stroke="#ffd25e" stroke-width="12" stroke-linecap="round"/>
    <circle cx="166" cy="166" r="18" fill="#7db7ff" ${line}/>
    <circle cx="78" cy="70" r="54" fill="#5fddb0" ${line}/>
    <path d="M28 52c34 16 66 16 100 0M26 84c34 16 70 16 104 0" ${thin}/>
    <circle cx="78" cy="82" r="8" fill="${INK}"/>`,

  // A duck, for the bath.
  'parent-toddler': `
    <path d="M24 120c0 38 30 60 78 60 46 0 74-24 74-62 0-10-4-18-10-22-8 14-26 20-48 14-8-2-14-6-18-12H40c-10 4-16 12-16 22z" fill="#ffd25e" ${line}/>
    <circle cx="80" cy="66" r="42" fill="#ffd25e" ${line}/>
    <path d="M42 62 12 72c4 12 18 16 32 12z" fill="#ff7a3d" ${line}/>
    <circle cx="70" cy="56" r="6" fill="${INK}"/>
    <path d="M98 134c10 14 34 14 44-2" ${thin}/>`,

  // Paint, and something to paint with.
  'parent-preschool': `
    <path d="M96 22c52 0 86 32 86 72 0 30-22 40-42 38-14-2-24 6-20 20 4 16-8 28-28 28-46 0-76-34-76-78s34-80 80-80z" fill="#fff6ea" ${line}/>
    <circle cx="62" cy="84" r="14" fill="#ff7d92" ${line}/>
    <circle cx="98" cy="56" r="14" fill="#ffd25e" ${line}/>
    <circle cx="140" cy="80" r="14" fill="#7db7ff" ${line}/>
    <circle cx="64" cy="128" r="14" fill="#5fddb0" ${line}/>`,

  // A school bag.
  'parent-school': `
    <path d="M76 38V28a16 16 0 0 1 16-16h16a16 16 0 0 1 16 16v10" ${thin}/>
    <path d="M44 88a50 50 0 0 1 50-50h12a50 50 0 0 1 50 50v80a18 18 0 0 1-18 18H62a18 18 0 0 1-18-18z" fill="#7db7ff" ${line}/>
    <path d="M44 118H30a8 8 0 0 0-8 8v34a8 8 0 0 0 8 8h14M156 118h14a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8h-14" fill="#4f93ea" ${line}/>
    <path d="M66 112h68v52H66z" fill="#ffd25e" ${line}/>
    <path d="M66 130h68M100 124v14M74 80h52" ${thin}/>`,

  // Headphones.
  'parent-teen': `
    <path d="M30 122v-20a70 70 0 0 1 140 0v20" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
    <path d="M30 122v-20a70 70 0 0 1 140 0v20" fill="none" stroke="#ff7d92" stroke-width="10" stroke-linecap="round"/>
    <path d="M36 108h18a10 10 0 0 1 10 10v52a10 10 0 0 1-10 10H36a22 22 0 0 1-22-22v-28a22 22 0 0 1 22-22z" fill="#ffd25e" ${line}/>
    <path d="M164 108h-18a10 10 0 0 0-10 10v52a10 10 0 0 0 10 10h18a22 22 0 0 0 22-22v-28a22 22 0 0 0-22-22z" fill="#ffd25e" ${line}/>`,

  // A home, with someone's place in it.
  'parent-adoption': `
    <path d="M38 90h124v88a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8z" fill="#fff6ea" ${line}/>
    <path d="M14 98 94 26a9 9 0 0 1 12 0l80 72-13 14-73-66-73 66z" fill="#5fddb0" ${line}/>
    <path d="M100 162s-32-17-32-39a17 17 0 0 1 32-8 17 17 0 0 1 32 8c0 22-32 39-32 39z" fill="#ff7d92" ${line}/>`,

  // A plant, looked after.
  'parent-you': `
    <path d="M100 122V62" ${thin}/>
    <path d="M100 96C60 98 36 78 34 44c40-2 64 18 66 52z" fill="#5fddb0" ${line}/>
    <path d="M100 76c-2-34 20-58 62-62 4 40-20 62-62 62z" fill="#3fbf8f" ${line}/>
    <path d="M52 122h96l-10 56a10 10 0 0 1-10 8H72a10 10 0 0 1-10-8z" fill="#ffd25e" ${line}/>
    <path d="M42 108h116a6 6 0 0 1 6 6v18H36v-18a6 6 0 0 1 6-6z" fill="#ffb84d" ${line}/>`,

  // A placard: equal.
  racism: `
    <path d="M92 118h16v68H92z" fill="#ffb84d" ${line}/>
    <path d="M32 18h136a10 10 0 0 1 10 10v82a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10z" fill="#fff6ea" ${line}/>
    <path d="M66 54h68M66 86h68" fill="none" stroke="#ff7d92" stroke-width="18" stroke-linecap="round"/>`,

  // Two that could swap places, and nothing would change.
  sexism: `
    <path d="M40 74c8-32 32-50 62-50 26 0 46 12 58 32" ${thin}/>
    <path d="m166 26-4 32-30-10" ${thin}/>
    <path d="M160 126c-8 32-32 50-62 50-26 0-46-12-58-32" ${thin}/>
    <path d="m34 174 4-32 30 10" ${thin}/>
    <circle cx="56" cy="100" r="32" fill="#7db7ff" ${line}/>
    <circle cx="144" cy="100" r="32" fill="#ffd25e" ${line}/>
    <path d="M42 94h28M42 108h28M130 94h28M130 108h28" ${thin}/>`,

  // A lamp, lit, and the moon.
  faith: `
    <path d="M148 22a40 40 0 1 0 30 66 46 46 0 0 1-30-66z" fill="#ffd25e" ${line}/>
    <path d="M78 52c20 22 28 36 28 50a28 28 0 0 1-56 0c0-14 8-28 28-50z" fill="#ff9a4d" ${line}/>
    <path d="M78 82c9 11 12 17 12 24a12 12 0 0 1-24 0c0-7 3-13 12-24z" fill="#ffe9a8" ${line}/>
    <path d="M14 126h128c0 30-22 50-52 50H66c-30 0-52-20-52-50z" fill="#7db7ff" ${line}/>
    <path d="M46 186h64" ${thin}/>
    <path d="M36 146h84" ${thin}/>`,

  // A rainbow, and a heart under it.
  lgbt: `
    <path d="M10 134a90 90 0 0 1 180 0z" fill="#ff7d92" ${line}/>
    <path d="M25 134a75 75 0 0 1 150 0z" fill="#ff9a4d"/>
    <path d="M39 134a61 61 0 0 1 122 0z" fill="#ffd25e"/>
    <path d="M53 134a47 47 0 0 1 94 0z" fill="#5fddb0"/>
    <path d="M67 134a33 33 0 0 1 66 0z" fill="#7db7ff"/>
    <path d="M10 134h180" ${thin}/>
    <path d="M100 190c-32-22-46-38-44-56 3-20 28-26 44-6 16-20 41-14 44 6 2 18-12 34-44 56z" fill="#fff6ea" ${line}/>`,

  // A way in, for everyone.
  disability: `
    <path d="M14 180h172L186 96z" fill="#5fddb0" ${line}/>
    <path d="M120 128V40h66v56" fill="#fff6ea" ${line}/>
    <path d="M138 58h30v28h-30z" fill="#7db7ff" ${line}/>
    <path d="M30 140 116 98M30 140v24M72 120v32" ${thin}/>
    <circle cx="52" cy="64" r="26" fill="#ffd25e" ${line}/>
    <path d="m41 65 8 8 14-17" ${thin}/>`,
};

export const sectionArt = {
  // Something to play with.
  games: `
    <path d="M62 60h76c30 0 48 24 50 60 2 34-10 50-26 50-18 0-26-28-42-28H80c-16 0-24 28-42 28-16 0-28-16-26-50 2-36 20-60 50-60z" fill="#ffd25e" ${line}/>
    <path d="M62 86v32M46 102h32" ${thin}/>
    <circle cx="128" cy="112" r="9" fill="#ff7d92" ${line}/>
    <circle cx="150" cy="90" r="9" fill="#5fddb0" ${line}/>
    <path d="M100 60V42c0-12 8-20 22-20" ${thin}/>`,

  // A door, open.
  opportunities: `
    <path d="M44 20h96v162H44z" fill="#2a2229" ${line}/>
    <path d="M60 36h64v146H60z" fill="#ffe9a8"/>
    <path d="M44 20l62 26v154l-62-18z" fill="#ff9a4d" ${line}/>
    <circle cx="92" cy="118" r="6" fill="${INK}"/>
    <path d="M12 182h176" ${thin}/>
    <path d="M160 64h26M156 40l18-18M158 90l18 16" ${thin}/>`,

  // The garage, with a car in it.
  garage: `
    <path d="M18 88 100 26l82 62v96H18z" fill="#fff6ea" ${line}/>
    <path d="M44 104h112v80H44z" fill="#5a4c56" ${line}/>
    <path d="M44 118h112" ${thin}/>
    <path d="M70 136h60l12 24v24H58v-24z" fill="#ff7d92" ${line}/>
    <path d="M76 144h48l6 14H70z" fill="#cfeefb" ${line}/>
    <circle cx="70" cy="172" r="5" fill="#ffd25e"/><circle cx="130" cy="172" r="5" fill="#ffd25e"/>
    <path d="M100 56v14" ${thin}/>`,

  // Looking things up.
  library: `
    <path d="M24 36h62c10 0 14 6 14 14v120c0-8-6-14-14-14H24z" fill="#fff6ea" ${line}/>
    <path d="M176 36h-62c-10 0-14 6-14 14v120c0-8 6-14 14-14h62z" fill="#fff6ea" ${line}/>
    <path d="M42 66h38M42 90h38M42 114h24" ${thin}/>
    <circle cx="134" cy="94" r="30" fill="#7db7ff" ${line}/>
    <path d="m156 118 28 32" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`,

  // Something to read.
  articles: `
    <path d="M30 28h112a8 8 0 0 1 8 8v140H40a18 18 0 0 1-18-18V36a8 8 0 0 1 8-8z" fill="#fff6ea" ${line}/>
    <path d="M150 74h26a6 6 0 0 1 6 6v78a18 18 0 0 1-18 18h-14z" fill="#ffd25e" ${line}/>
    <path d="M42 52h48v42H42z" fill="#ff7d92" ${line}/>
    <path d="M106 56h24M106 82h24M42 116h88M42 142h88" ${thin}/>`,
} as const;
