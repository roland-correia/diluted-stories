// "Signs": what a road sign, a light or a line on the road is telling you. We drew each one
// ourselves from the signs in the Highway Code, which anyone may use under the Open
// Government Licence. The wrong answers are other signs, so each one says what that looks like.

import { randomFrom } from './random';
import type { ChoiceQuestion, Level, Option } from './types';
import type { Reply } from './written';

export const signsSkills: Record<string, string> = {
  orders: 'Circles: what you must do',
  warnings: 'Triangles: what is ahead',
  lines: 'Lights and lines',
  places: 'Rectangles: where things are',
};

const RED = '#d4001a', BLUE = '#0a5cad', INK = '#151515', GREEN = '#00843d', AMBER = '#ffb000', YELLOW = '#ffd400', ROAD = '#4a4f55';
const svg = (inside: string) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;
const line = (d: string, width = 8, colour = INK) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="butt" stroke-linejoin="round"/>`;
const fill = (d: string, colour = INK) => `<path d="${d}" fill="${colour}"/>`;
const dot = (x: number, y: number, r: number, colour = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`;
const text = (say: string, x: number, y: number, size: number, colour = INK) => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${colour}">${say}</text>`;
/** A filled arrow pointing up, turned around its middle. */
const arrow = (x: number, y: number, turn: number, colour = INK, size = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><path d="M0 -26L17 -5H6V26H-6V-5H-17Z" fill="${colour}"/></g>`;

const triangle = (inside: string) => svg(`<path d="M60 13L111 102H9Z" fill="#fff" stroke="${RED}" stroke-width="11" stroke-linejoin="round"/>${inside}`);
const ring = (inside: string) => svg(`<circle cx="60" cy="60" r="49" fill="#fff" stroke="${RED}" stroke-width="12"/>${inside}`);
const banned = `<path d="M26 26L94 94" stroke="${RED}" stroke-width="10"/>`;
const disc = (inside: string) => svg(`<circle cx="60" cy="60" r="54" fill="${BLUE}" stroke="#fff" stroke-width="3"/>${inside}`);
const plate = (inside: string, colour = BLUE) => svg(`<rect x="10" y="10" width="100" height="100" rx="8" fill="${colour}" stroke="#fff" stroke-width="3"/>${inside}`);
const road = (inside: string) => svg(`<rect x="5" y="5" width="110" height="110" rx="8" fill="${ROAD}"/>${inside}`);
const lights = (on: string[], extra = '') => svg(`<rect x="38" y="4" width="44" height="112" rx="10" fill="#1c1f22"/>${[['red', 23, '#ff2a2a'], ['amber', 60, AMBER], ['green', 97, '#1fd566']].map(([name, y, colour]) => `<circle cx="60" cy="${y}" r="15" fill="${on.includes(name as string) ? colour : '#3a3f44'}"/>`).join('')}${extra}`);

const bike = (x: number, y: number, s: number, colour = INK) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${colour}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><circle cx="-19" cy="9" r="13"/><circle cx="19" cy="9" r="13"/><path d="M-19 9L-9 -11H11L19 9M-9 -11L0 9L11 -11M0 9H-19M-14 -16H-5M11 -11L9 -19H17"/></g>`;
/** Somebody walking. */
const walker = (x: number, y: number, s: number, colour = INK) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="1" cy="-25" r="6" fill="${colour}"/><path d="M0 -15L-1 4M-1 4L-11 23M-1 4L8 12L9 24M0 -13L-11 -3L-10 5M0 -13L9 -3L15 0" fill="none" stroke="${colour}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const car = (x: number, y: number, colour: string) => `<g transform="translate(${x} ${y})" fill="${colour}"><path d="M-15 14V-1L-10 -14H10L15 -1V14H9V9H-9V14Z"/><path d="M-8 -9H8L10 -2H-10Z" fill="#fff"/></g>`;
/** Three arrows going round, as they do on the road: clockwise. */
const round = (x: number, y: number, r: number, width: number, colour: string) =>
  [0, 120, 240].map((turn) => `<g transform="rotate(${turn} ${x} ${y})"><path d="M${x - r * 0.87} ${y + r * 0.5}A${r} ${r} 0 0 1 ${x - r * 0.1} ${y - r}" fill="none" stroke="${colour}" stroke-width="${width}"/><path d="M${x - r * 0.15} ${y - r - width * 1.15}L${x + r * 0.5} ${y - r * 0.93}L${x - r * 0.15} ${y - r + width * 1.15}Z" fill="${colour}"/></g>`).join('');

export interface Sign {
  id: string;
  level: Level;
  skill: string;
  svg: string;
  /** What it means: the answer. */
  means: string;
  /** What is on it, for anyone who can't see it, and when it is the wrong answer. */
  looks: string;
  /** Something to remember it by. */
  why: string;
  /** Other signs it is easily mixed up with. */
  near?: string[];
  /** Or answers of its own, when no other sign would do. */
  wrong?: Reply[];
}

export const signs: Sign[] = [
  // ---------------------------------------------------------------- circles
  { id: 'no-entry', level: 1, skill: 'orders', svg: svg(`<circle cx="60" cy="60" r="54" fill="${RED}"/><rect x="24" y="49" width="72" height="22" fill="#fff"/>`), means: 'No entry', looks: 'a red circle with a white bar across it', why: 'You often see it at the far end of a one-way street. Nothing can go in past it.', near: ['no-vehicles', 'no-waiting', 'no-through'] },
  { id: 'limit-30', level: 1, skill: 'orders', svg: ring(text('30', 60, 77, 48)), means: "Don't go faster than 30 mph", looks: 'a red ring with 30 in it', why: 'A red ring tells you what you must not do. Here, it is going over 30.', near: ['least-30', 'national'], },
  { id: 'ahead-only', level: 1, skill: 'orders', svg: disc(arrow(60, 60, 0, '#fff', 1.35)), means: 'Go straight on only', looks: 'a blue circle with a white arrow pointing up', why: 'A blue circle tells you what you must do. Turning is not allowed.', near: ['one-way', 'keep-left'] },
  { id: 'no-right', level: 1, skill: 'orders', svg: ring(`${line('M46 88V62Q46 50 58 50H68', 10)}${fill('M66 34L90 50L66 66Z')}${banned}`), means: 'No right turn', looks: 'a red ring with an arrow bending right, and a red line through it', why: 'The red line crosses out what you must not do.', near: ['bend-right', 'no-u-turn', 'keep-left'] },
  { id: 'stop-sign', level: 1, skill: 'orders', svg: svg(`<path d="M37 5H83L115 37V83L83 115H37L5 83V37Z" fill="${RED}"/>${text('STOP', 60, 73, 36, '#fff')}`), means: 'Stop at the line every time', looks: 'a red sign with eight sides, and the word STOP', why: 'It is the only one with eight sides, so you know it even under snow.', wrong: [['Stop only if something is coming', 'That is what a give way sign means. With this one, your wheels have to stop.'], ['Stop for five minutes', "You stop, look, and go when it's clear."]] },
  { id: 'give-way', level: 1, skill: 'orders', svg: svg(`<path d="M60 107L9 18H111Z" fill="#fff" stroke="${RED}" stroke-width="11" stroke-linejoin="round"/>${text('GIVE', 60, 43, 17)}${text('WAY', 60, 60, 17)}`), means: 'Let cars on the main road go first', looks: 'a white triangle pointing down, with a red edge', why: 'It is the only triangle that points down. You only have to stop if something is coming.', wrong: [['Always stop at the line', 'That is the sign with eight sides. Here, you can go on if it is clear.'], ["It's your turn to go", 'It tells you to give way, and not that others will.']] },
  { id: 'no-vehicles', level: 2, skill: 'orders', svg: ring(''), means: 'No vehicles, unless you are pushing a bike', looks: 'a red ring with nothing in it', why: 'Nothing is shown, as it means everything with wheels that you ride or drive.', near: ['no-entry', 'national', 'no-cycling'] },
  { id: 'national', level: 2, skill: 'orders', svg: svg(`<circle cx="60" cy="60" r="53" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M95 22L25 98" stroke="${INK}" stroke-width="15"/>`), means: 'The national speed limit starts here', looks: 'a white circle with a black line across it', why: 'For a car, it is 60 mph with one lane each way, and 70 on a dual carriageway.', near: ['no-vehicles', 'limit-30', 'motorway-end'] },
  { id: 'no-overtaking', level: 2, skill: 'orders', svg: ring(car(43, 62, INK) + car(77, 62, RED)), means: 'No overtaking', looks: 'a red ring with a black car and a red car side by side', why: 'The red car is the one that is trying to pass. Red means no.', near: ['two-way', 'give-priority', 'no-vehicles'] },
  { id: 'keep-left', level: 2, skill: 'orders', svg: disc(arrow(60, 60, 225, '#fff', 1.35)), means: 'Keep to the left of this', looks: 'a blue circle with a white arrow pointing down to the left', why: 'You see it on a post in the middle of the road. The arrow shows which side to pass.', near: ['ahead-only', 'no-right', 'mini-roundabout'] },
  { id: 'mini-roundabout', level: 2, skill: 'orders', svg: disc(round(60, 60, 27, 9, '#fff')), means: 'Mini-roundabout', looks: 'a blue circle with three white arrows going round', why: 'Blue circle: you must go round it. In a red triangle, it warns of a bigger one ahead.', near: ['roundabout', 'ahead-only', 'no-u-turn'] },
  { id: 'no-cycling', level: 2, skill: 'orders', svg: ring(bike(60, 60, 1.05)), means: 'No cycling', looks: 'a red ring with a bike in it', why: "It looks as if it's for bikes. A red ring means the opposite.", near: ['bikes-only', 'bikes-ahead', 'no-vehicles'] },
  { id: 'bikes-only', level: 2, skill: 'orders', svg: disc(bike(60, 60, 1.1, '#fff')), means: 'For bikes only', looks: 'a blue circle with a white bike in it', why: 'Blue is for what you can do here. Cars, and people walking, go another way.', near: ['no-cycling', 'bikes-ahead'] },
  { id: 'no-u-turn', level: 2, skill: 'orders', svg: ring(`${line('M78 88V54A17 17 0 0 0 44 54V66', 10)}${fill('M28 62L44 86L60 62Z')}${banned}`), means: 'No U-turns', looks: 'a red ring with an arrow turning back, and a red line through it', why: "You can't turn round to go back the way you came.", near: ['no-right', 'mini-roundabout'] },
  { id: 'least-30', level: 3, skill: 'orders', svg: disc(text('30', 60, 78, 50, '#fff')), means: 'Go at 30 mph or faster', looks: 'a blue circle with 30 in it', why: 'It is rare. Red ring for the most you can do, blue circle for the least.', near: ['limit-30', 'national'] },
  { id: 'no-waiting', level: 3, skill: 'orders', svg: svg(`<circle cx="60" cy="60" r="49" fill="${BLUE}" stroke="${RED}" stroke-width="12"/>${banned}`), means: 'No waiting', looks: 'a blue circle with a red edge and one red line', why: 'One line: no waiting. Two lines: you can\'t even stop.', near: ['no-stopping', 'no-entry', 'no-vehicles'] },
  { id: 'no-stopping', level: 3, skill: 'orders', svg: svg(`<circle cx="60" cy="60" r="49" fill="${BLUE}" stroke="${RED}" stroke-width="12"/>${banned}<path d="M94 26L26 94" stroke="${RED}" stroke-width="10"/>`), means: 'No stopping', looks: 'a blue circle with a red edge and a red cross', why: 'Not even to let somebody out. Roads with it are called clearways.', near: ['no-waiting', 'lane-closed', 'crossroads'] },
  { id: 'give-priority', level: 3, skill: 'orders', svg: ring(arrow(43, 60, 0, RED, 1.05) + arrow(77, 60, 180, INK, 1.05)), means: 'Let cars coming the other way go first', looks: 'a red ring with a red arrow pointing up and a black one pointing down', why: 'The red arrow is you, and red means wait.', near: ['priority', 'two-way', 'no-overtaking'] },

  // ---------------------------------------------------------------- triangles
  { id: 'bend-right', level: 1, skill: 'warnings', svg: triangle(line('M50 94V76Q50 58 72 51', 11)), means: 'Bend to the right', looks: 'a red triangle with a thick line bending right', why: 'A triangle warns you about what is coming. Slow down before you reach it.', near: ['no-right', 'double-bend', 'junction-right'] },
  { id: 'crossroads', level: 1, skill: 'warnings', svg: triangle(`${line('M60 56V94', 11)}${fill('M60 38L71 58H49Z')}${line('M38 76H82', 7)}`), means: 'Crossroads ahead', looks: 'a red triangle with a cross, and its upright line is thicker', why: 'The thicker line is the road that goes first. Here, it is yours. Watch the other one all the same.', near: ['t-junction', 'junction-right', 'no-stopping'] },
  { id: 'roundabout', level: 1, skill: 'warnings', svg: triangle(round(60, 73, 17, 6, INK)), means: 'Roundabout ahead', looks: 'a red triangle with three black arrows going round', why: 'A triangle is a warning, so the roundabout is still ahead of you.', near: ['mini-roundabout', 'two-way'] },
  { id: 'lights-ahead', level: 1, skill: 'warnings', svg: triangle(`<rect x="51" y="44" width="18" height="48" rx="5" fill="${INK}"/>${dot(60, 54, 6, '#ff2a2a')}${dot(60, 68, 6, AMBER)}${dot(60, 82, 6, '#1fd566')}`), means: 'Traffic lights ahead', looks: 'a red triangle with three lights in it', why: 'You often see it where the lights are hidden by a bend.', near: ['crossing-ahead', 'danger', 'roundabout'] },
  { id: 'road-works', level: 1, skill: 'warnings', svg: triangle(`${fill('M66 92Q80 68 94 92Z')}${dot(56, 50, 6)}${line('M54 58L45 74L53 80L50 93M45 74L36 92', 7)}${line('M54 60L66 72M48 66L74 86', 5)}`), means: 'Road works', looks: 'a red triangle with somebody digging', why: 'Expect lower limits, closed lanes and people in the road.', near: ['rocks', 'crossing-ahead', 'children'] },
  { id: 'crossing-ahead', level: 1, skill: 'warnings', svg: triangle(`${walker(60, 68, 0.82)}${line('M30 96L36 88M44 96L48 88M58 96L60 88M72 96L71 88M86 96L82 88', 5)}`), means: 'Zebra crossing ahead', looks: 'a red triangle with somebody walking on stripes', why: 'Look for people who are waiting to cross, and be ready to stop.', near: ['children', 'road-works', 'level-crossing'] },
  { id: 'children', level: 1, skill: 'warnings', svg: triangle(`${walker(50, 72, 0.78)}${walker(74, 77, 0.6)}`), means: 'Children going to or from school', looks: 'a red triangle with two people, one of them smaller', why: 'Slow down at any time of day. Children can run out without looking.', near: ['crossing-ahead', 'road-works'] },
  { id: 't-junction', level: 2, skill: 'warnings', svg: triangle(`${line('M60 92V60', 7)}${line('M38 59H82', 12)}`), means: 'The road ends at a junction', looks: 'a red triangle with a T', why: "The thicker line goes first. That isn't yours, so give way.", near: ['crossroads', 'no-through', 'junction-right'] },
  { id: 'junction-right', level: 2, skill: 'warnings', svg: triangle(`${line('M54 46V94', 12)}${line('M54 72H82', 7)}`), means: 'Side road on the right', looks: 'a red triangle with a thick line, and a thin one joining from the right', why: "You're on the thick line, so you go first. Look out for cars pulling out.", near: ['t-junction', 'crossroads', 'bend-right'] },
  { id: 'double-bend', level: 2, skill: 'warnings', svg: triangle(line('M68 95V82L49 66V46', 11)), means: 'Two bends, the first to the left', looks: 'a red triangle with a thick line that bends twice', why: 'Follow the line from the bottom. It turns left, and then back.', near: ['bend-right', 'slippery'] },
  { id: 'two-way', level: 2, skill: 'warnings', svg: triangle(arrow(48, 70, 0, INK, 0.82) + arrow(72, 70, 180, INK, 0.82)), means: 'Cars come both ways from here', looks: 'a red triangle with one arrow up and one down', why: 'You often see it at the end of a one-way street. Get back to your side.', near: ['give-priority', 'priority', 'one-way'] },
  { id: 'slippery', level: 2, skill: 'warnings', svg: triangle(`<g transform="translate(60 60) scale(0.85)">${car(0, 0, INK)}</g>${line('M50 76Q42 82 50 87T46 97M70 76Q62 82 70 87T66 97', 4.5)}`), means: 'Slippery road', looks: 'a red triangle with a car and two wavy lines', why: 'Slow down before you reach it, and brake gently.', near: ['double-bend', 'side-wind', 'no-overtaking'] },
  { id: 'narrows', level: 2, skill: 'warnings', svg: triangle(line('M42 94V80L51 68V50M78 94V80L69 68V50', 7)), means: 'The road gets narrower', looks: 'a red triangle with two lines that move closer together', why: 'Both sides come in. Be ready to wait for someone coming the other way.', near: ['two-way', 'motorway', 'double-bend'] },
  { id: 'hump', level: 2, skill: 'warnings', svg: triangle(fill('M28 92Q42 92 48 80Q60 58 72 80Q78 92 92 92Z')), means: 'Hump in the road', looks: 'a red triangle with one bump', why: 'Slow down. It is often there to make you.', near: ['rough', 'hill'] },
  { id: 'bikes-ahead', level: 2, skill: 'warnings', svg: triangle(bike(60, 74, 0.8)), means: 'Bikes ahead', looks: 'a red triangle with a bike in it', why: 'A triangle warns you. People on bikes may join the road or cross it.', near: ['no-cycling', 'bikes-only', 'children'] },
  { id: 'rocks', level: 3, skill: 'warnings', svg: triangle(`${fill('M28 95L50 95L42 74L46 66L38 56L28 74Z')}${fill('M58 62L66 58L71 65L64 71ZM70 76L80 73L84 82L75 87ZM55 80L63 78L65 88L57 91Z')}`), means: 'Rocks may fall, or be on the road', looks: 'a red triangle with a cliff and falling stones', why: 'Look at the road ahead, more than up at the cliff.', near: ['road-works', 'hill', 'danger'] },
  { id: 'rough', level: 3, skill: 'warnings', svg: triangle(fill('M26 92Q34 92 37 84Q45 66 53 84Q56 90 60 90Q64 90 67 84Q75 66 83 84Q86 92 94 92Z')), means: 'Uneven road', looks: 'a red triangle with two bumps', why: 'One bump is a hump. Two bumps mean that the whole road is rough.', near: ['hump', 'slippery', 'hill'] },
  { id: 'hill', level: 3, skill: 'warnings', svg: triangle(`${fill('M30 60L90 92H30Z')}<g transform="rotate(27 66 66)">${text('10%', 64, 66, 15)}</g>`), means: 'Steep hill down', looks: 'a red triangle with a slope and 10% on it', why: 'Read it from left to right, and it goes down. Use a low gear.', near: ['hump', 'rocks', 'rough'] },
  { id: 'level-crossing', level: 3, skill: 'warnings', svg: triangle(line('M34 72H86M34 84H86M39 62V93M52 62V93M68 62V93M81 62V93', 5.5)), means: 'Level crossing with a barrier', looks: 'a red triangle with a gate', why: 'A gate means it has a barrier. A train means that nothing will hold you back.', near: ['train', 'crossing-ahead', 'road-works'] },
  { id: 'train', level: 3, skill: 'warnings', svg: triangle(`${fill('M36 84V64H52V56H46V50H70V56H66V64H74V54H82V64H86V84Z')}<rect x="52" y="54" width="10" height="9" fill="#fff"/>${dot(45, 88, 6)}${dot(61, 88, 6)}${dot(77, 88, 6)}`), means: 'Level crossing with no barrier', looks: 'a red triangle with a steam train', why: 'There is nothing to stop you, so look both ways, and listen.', near: ['level-crossing', 'danger', 'crossing-ahead'] },
  { id: 'side-wind', level: 3, skill: 'warnings', svg: triangle(`${line('M40 94V54', 5)}${fill('M41 51L78 60L74 67L80 74L41 73Z')}`), means: 'Strong winds from the side', looks: 'a red triangle with a windsock', why: 'Hold the wheel firmly, and leave more room for lorries, motorbikes and bikes.', near: ['slippery', 'hill', 'danger'] },
  { id: 'danger', level: 3, skill: 'warnings', svg: triangle(`${fill('M53 42H67L64 76H56Z')}${dot(60, 87, 6.5)}`), means: 'Another danger, written on a plate below', looks: 'a red triangle with an exclamation mark', why: 'The sign underneath says what it is, such as "Ford" or "Blind summit".', near: ['side-wind', 'rocks', 'lights-ahead'] },

  // ---------------------------------------------------------------- lights and lines
  { id: 'light-red', level: 1, skill: 'lines', svg: lights(['red']), means: 'Stop, and wait behind the line', looks: 'a red light on its own', why: 'Even when nothing seems to be coming.', near: ['light-amber', 'light-red-amber', 'light-green'] },
  { id: 'light-amber', level: 1, skill: 'lines', svg: lights(['amber']), means: 'Stop, unless stopping could cause a crash', looks: 'an amber light on its own', why: 'It comes after green. It means stop, and not hurry.', near: ['light-red-amber', 'light-green', 'light-red'] },
  { id: 'light-red-amber', level: 1, skill: 'lines', svg: lights(['red', 'amber']), means: 'Still stop, as green comes next', looks: 'a red light and an amber light together', why: "You can get ready. You can't go until it is green.", near: ['light-amber', 'light-green'] },
  { id: 'light-green', level: 1, skill: 'lines', svg: lights(['green']), means: 'Go, if the way is clear', looks: 'a green light on its own', why: "It doesn't mean that it's safe. Let people finish crossing first.", near: ['light-red-amber', 'light-amber', 'green-arrow'] },
  { id: 'lane-closed', level: 1, skill: 'lines', svg: svg(`<rect x="8" y="8" width="104" height="104" rx="8" fill="#16181b"/><path d="M30 30L90 90M90 30L30 90" stroke="#ff2a2a" stroke-width="13"/>`), means: 'This lane is closed', looks: 'a red X on a black sign over the road', why: 'Get out of it as soon as you safely can. Somebody may be stopped ahead.', near: ['no-stopping', 'crossroads', 'light-red'] },
  { id: 'double-yellow', level: 2, skill: 'lines', svg: road(`<rect x="5" y="5" width="24" height="110" fill="#b9bdc1"/><rect x="36" y="5" width="6" height="110" fill="${YELLOW}"/><rect x="47" y="5" width="6" height="110" fill="${YELLOW}"/>`), means: 'No waiting here at any time', looks: 'two yellow lines along the edge of the road', why: 'One line means at some times, which a sign will give you.', near: ['box', 'solid-line', 'zigzag'] },
  { id: 'box', level: 2, skill: 'lines', svg: road(`<path d="M20 20H100V100H20ZM20 20L100 100M100 20L20 100M60 20L100 60L60 100L20 60Z" fill="none" stroke="${YELLOW}" stroke-width="5"/>`), means: 'Only go in if you can get out', looks: 'a yellow box full of criss-cross lines', why: 'Wait behind it until there is room for you on the other side.', near: ['double-yellow', 'zigzag', 'give-way-lines'] },
  { id: 'zigzag', level: 2, skill: 'lines', svg: road(`${line('M22 112L34 88L22 64L34 40', 5, '#fff')}${line('M98 112L86 88L98 64L86 40', 5, '#fff')}${[16, 34, 52, 70, 88].map((x) => `<rect x="${x}" y="12" width="10" height="20" fill="#fff"/>`).join('')}`), means: 'A crossing: no parking or overtaking', looks: 'white zig-zag lines at both sides of the road', why: 'Parked cars would hide people who are about to cross.', near: ['box', 'give-way-lines', 'double-yellow'] },
  { id: 'green-arrow', level: 2, skill: 'lines', svg: lights(['red'], `<rect x="84" y="75" width="34" height="41" rx="8" fill="#1c1f22"/>${`<g transform="translate(101 96) rotate(90) scale(0.48)"><path d="M0 -26L17 -5H6V26H-6V-5H-17Z" fill="#1fd566"/></g>`}`), means: 'Only go the way that the arrow points', looks: 'a red light, with a green arrow beside it', why: "You can go that way whatever else is showing, if it's clear.", near: ['light-green', 'light-red', 'ahead-only'] },
  { id: 'twin-red', level: 2, skill: 'lines', svg: svg(`<rect x="6" y="26" width="108" height="68" rx="12" fill="#1c1f22"/><path d="M60 26V94" stroke="#3a3f44" stroke-width="2"/>${dot(33, 60, 19, '#ff2a2a')}${dot(87, 60, 19, '#7a1717')}`), means: 'You must stop: a train may be coming', looks: 'two red lights side by side, flashing in turn', why: 'You see them at level crossings, and at some fire stations and bridges that open.', near: ['light-red', 'light-amber', 'lane-closed'] },
  { id: 'solid-line', level: 3, skill: 'lines', svg: road(`<rect x="52" y="5" width="6" height="110" fill="#fff"/>${[10, 45, 80].map((y) => `<rect x="64" y="${y}" width="6" height="24" fill="#fff"/>`).join('')}${arrow(30, 66, 0, '#ffd400', 0.8)}`), means: "Don't cross the middle to overtake", looks: 'a solid white line next to you, and a broken one beside it', why: 'The line nearest to you is the one that counts. The yellow arrow is you.', near: ['broken-line', 'hazard-line', 'double-yellow'] },
  { id: 'broken-line', level: 3, skill: 'lines', svg: road(`<rect x="64" y="5" width="6" height="110" fill="#fff"/>${[10, 45, 80].map((y) => `<rect x="52" y="${y}" width="6" height="24" fill="#fff"/>`).join('')}${arrow(30, 66, 0, '#ffd400', 0.8)}`), means: "You may overtake, if it's safe", looks: 'a broken white line next to you, and a solid one beside it', why: 'Be back on your side before the line nearest you turns solid. The yellow arrow is you.', near: ['solid-line', 'hazard-line', 'zigzag'] },
  { id: 'hazard-line', level: 3, skill: 'lines', svg: road(`${[5, 62].map((y) => `<rect x="57" y="${y}" width="6" height="46" fill="#fff"/>`).join('')}`), means: 'Danger ahead, such as a bend', looks: 'long white lines in the middle, with short gaps', why: 'The more paint there is, the more danger there is.', near: ['solid-line', 'broken-line', 'give-way-lines'] },
  { id: 'give-way-lines', level: 3, skill: 'lines', svg: road(`${[10, 30, 50, 70, 90].map((x) => `<rect x="${x}" y="36" width="12" height="6" fill="#fff"/><rect x="${x}" y="48" width="12" height="6" fill="#fff"/>`).join('')}<path d="M60 108L48 68H72Z" fill="none" stroke="#fff" stroke-width="5"/>`), means: 'Give way at these lines', looks: 'two broken white lines across the road, and a triangle', why: 'You can go without stopping if it is clear. One solid line means you have to stop.', near: ['zigzag', 'box', 'hazard-line'] },

  // ---------------------------------------------------------------- rectangles
  { id: 'motorway', level: 1, skill: 'places', svg: plate(`<path d="M42 96L50 50V24M78 96L70 50V24" fill="none" stroke="#fff" stroke-width="10"/><path d="M28 46H92" stroke="#fff" stroke-width="9"/>`), means: 'A motorway starts here', looks: 'a blue sign with two lanes and a bridge', why: 'From here, the motorway rules apply. No walking, no bikes and no stopping.', near: ['motorway-end', 'narrows', 'one-way'] },
  { id: 'parking', level: 1, skill: 'places', svg: plate(text('P', 60, 87, 78, '#fff')), means: 'You can park here', looks: 'a blue square with a white P', why: 'Look for a smaller sign with the times, and what it costs.', near: ['no-waiting', 'hospital', 'one-way'] },
  { id: 'one-way', level: 1, skill: 'places', svg: plate(arrow(60, 60, 0, '#fff', 1.5)), means: 'One-way street', looks: 'a blue square with a white arrow pointing up', why: "A square gives you information: nobody should be coming towards you. In a circle, the arrow is an order.", near: ['ahead-only', 'priority', 'two-way'] },
  { id: 'no-through', level: 1, skill: 'places', svg: plate(`<path d="M60 100V48" stroke="#fff" stroke-width="15"/><rect x="30" y="26" width="60" height="20" fill="${RED}" stroke="#fff" stroke-width="3"/>`), means: 'No way out at the other end', looks: 'a blue square with a white T that has a red top', why: 'You can drive in. You will have to turn round to get out.', near: ['t-junction', 'no-entry', 'one-way'] },
  { id: 'hospital', level: 2, skill: 'places', svg: plate(`<path d="M38 28V92M82 28V92M38 60H82" stroke="#fff" stroke-width="15"/>`), means: 'Hospital ahead', looks: 'a blue square with a white H', why: 'Look at the smaller words on it. Not every hospital has A&E.', near: ['parking', 'motorway', 'no-through'] },
  { id: 'priority', level: 2, skill: 'places', svg: plate(arrow(42, 60, 0, '#fff', 1.35) + arrow(80, 62, 180, RED, 1.05)), means: 'You go first, before cars coming towards you', looks: 'a blue square with a big white arrow up and a small red one down', why: 'The big white arrow is you. Check that they have seen you, all the same.', near: ['give-priority', 'two-way', 'one-way'] },
  { id: 'motorway-end', level: 2, skill: 'places', svg: plate(`<path d="M42 96L50 50V24M78 96L70 50V24" fill="none" stroke="#fff" stroke-width="10"/><path d="M28 46H92" stroke="#fff" stroke-width="9"/><path d="M14 106L106 14" stroke="${RED}" stroke-width="10"/>`), means: 'The motorway ends here', looks: 'a blue sign with two lanes and a bridge, and a red line through it', why: 'Check your speed. 50 can feel slow after a while at 70.', near: ['motorway', 'national', 'no-through'] },
  { id: 'countdown', level: 2, skill: 'places', svg: plate(`<path d="M24 26L96 46M24 50L96 70M24 74L96 94" stroke="#fff" stroke-width="10"/>`), means: 'The exit is 300 yards away', looks: 'a blue sign with three white stripes', why: 'Each line is 100 yards, so you will see two next, and then one.', near: ['motorway', 'motorway-end', 'bus-lane'] },
  { id: 'bus-lane', level: 3, skill: 'places', svg: plate(`<rect x="22" y="36" width="42" height="34" rx="5" fill="#fff"/><path d="M27 42H59V53H27Z" fill="${BLUE}"/>${dot(32, 72, 5.5, '#fff')}${dot(54, 72, 5.5, '#fff')}<path d="M76 22V98" stroke="#fff" stroke-width="5" stroke-dasharray="11 7"/>${arrow(93, 60, 0, '#fff', 0.72)}`), means: 'A lane for buses', looks: 'a blue sign with a bus, a broken line and an arrow', why: 'The sign gives the times. Outside of them, you can use it.', near: ['one-way', 'parking', 'countdown'] },
  { id: 'sos-area', level: 3, skill: 'places', svg: plate(`<rect x="26" y="26" width="68" height="44" rx="6" fill="#f58220"/>${text('SOS', 60, 58, 30, '#fff')}<path d="M38 90Q60 74 82 90" fill="none" stroke="#fff" stroke-width="8"/><rect x="29" y="85" width="17" height="13" rx="4" fill="#fff"/><rect x="74" y="85" width="17" height="13" rx="4" fill="#fff"/>`), means: 'Somewhere to stop if you break down', looks: 'a blue sign with SOS and a phone', why: 'You see it on motorways that have no hard shoulder. It is only for emergencies.', near: ['parking', 'hospital', 'motorway'] },
  { id: 'green-sign', level: 3, skill: 'places', svg: plate(`<rect x="16" y="16" width="88" height="88" rx="4" fill="none" stroke="#fff" stroke-width="3"/>${text('A12', 60, 54, 30, YELLOW)}${text('Exeby', 60, 86, 24, '#fff')}`, GREEN), means: 'Directions on a main road', looks: 'a green sign with a road number in yellow', why: 'Green for main roads, blue for motorways, white for smaller ones, brown for places to visit.', wrong: [['Directions on a motorway', 'Motorway signs are blue, with white words.'], ['Places to visit', 'Signs to places like that are brown.']] },
  { id: 'brown-sign', level: 3, skill: 'places', svg: plate(`<path d="M30 92V46H38V54H46V46H54V54H66V46H74V54H82V46H90V92H68V78A8 8 0 0 0 52 78V92Z" fill="#fff"/>`, '#7a4a1e'), means: 'Something to visit', looks: 'a brown sign with a castle', why: 'Brown is for days out: castles, beaches, museums and zoos.', wrong: [['A building that is falling down', 'It is an invitation. Brown signs point to places that you may like to see.'], ['A road with a narrow gate', 'That would be a red triangle, as a warning.']] },
];

/** What the shape alone tells you. */
const TIPS: Record<string, string> = {
  orders: 'Circles give orders. A red one says what you must not do, and a blue one what you must.',
  warnings: 'Triangles warn you about something ahead, so slow down and look for it.',
  lines: 'Lines across the road are about stopping. Lines along it are about where you can go.',
  places: 'Squares and rectangles give you information.',
};
const LIGHTS = 'Red, red and amber, green, amber, and back to red. Only green means go.';
const OWN_SHAPE = ['stop-sign', 'give-way'];
const at = new Map(signs.map((sign) => [sign.id, sign]));
const sentence = (words: string) => words[0].toUpperCase() + words.slice(1);

/** The question for a sign. Wrong answers come from the signs it is mixed up with. */
export function signQuestion(sign: Sign, seed: string): ChoiceQuestion {
  const r = randomFrom(`signs-${sign.id}/${seed}`);
  const others: Option[] = sign.wrong
    ? sign.wrong.map(([text, why]) => ({ text, why, call: 'risky' }))
    : r
        .shuffle(sign.near!)
        .slice(0, 2)
        .map((id) => ({ text: at.get(id)!.means, why: `That one is ${at.get(id)!.looks}.`, call: 'risky' }));
  return {
    kind: 'choice',
    id: `signs-${sign.id}`,
    game: 'signs',
    skill: sign.skill,
    level: sign.level,
    ask: 'What does it mean?',
    picture: { svg: sign.svg, says: `${sentence(sign.looks)}.` },
    options: r.shuffle([{ text: sign.means, why: sign.why, call: 'best' as const }, ...others]),
    method: [OWN_SHAPE.includes(sign.id) ? 'Stop and give way each have a shape of their own, so that you can tell them from behind.' : sign.svg.includes('height="112" rx="10"') || sign.id === 'twin-red' ? LIGHTS : TIPS[sign.skill]],
  };
}
