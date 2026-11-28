// Brings the full-length character to life on a "stage" ([data-stage]). Hovering over
// it makes it livelier, and a tap or click (or Enter, as the stage is a button) makes it
// do a move. There are three kinds of character:
//
// - Drawn (src/scripts/avatar.ts): breathes and blinks, wanders a few steps left and
//   right, and now and then waves, jumps, dances, cheers, twirls, laughs or shows a heart.
// - Painted, with motion clips (src/scripts/motion.ts): stays on its spot and moves like
//   film, idling, waving, cheering, laughing, thinking, turning and stepping about.
// - Painted, with still poses only: stays on its spot, breathes and blinks, and fades
//   gently into a wave, a cheer, a laugh or a thinking pose and back.
//
// On a painted view (src/lib/views.ts) the character stands on the scene's ground, at
// the scene's scale, lit to match.
//
// People who ask their device for reduced motion get a still character: no walking and
// no moves, and the breathing and blinking are switched off in the CSS.

import { characterSvg } from './avatar';
import { mountMotion, type MotionPlayer } from './motion';
import type { Character } from '../lib/game';
import { hasArt, motionOf } from '../lib/cast';
import { isView, paintedView, viewHtml, type ViewId } from '../lib/views';

const DRAWN_MOVES = ['wave', 'jump', 'dance', 'cheer', 'heart', 'twirl', 'laugh', 'wave', 'jump'] as const;
const STILL_MOVES = ['wave', 'cheer', 'laugh', 'think', 'heart', 'wave'] as const;
type Move = (typeof DRAWN_MOVES)[number] | (typeof STILL_MOVES)[number];
const MOVE_TIME: Record<Move, number> = { wave: 1600, jump: 900, dance: 2000, cheer: 1300, heart: 1500, twirl: 1000, laugh: 1400, think: 1900 };

// What a painted character with clips does when tapped, and on its own now and then.
const TAP_CLIPS = ['wave', 'cheer', 'laugh'];
const IDLE_CLIPS = ['think', 'turn', 'walk', 'wave', 'think', 'walk'];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export interface Stage {
  /** Redraw the character after its look changes. */
  draw: (character: Character) => void;
  /** Make the character do a move straight away. */
  emote: (name?: Move) => void;
  /** Change the place the character stands in (src/lib/views.ts). */
  setView: (view: ViewId) => void;
}

export function mountStage(stage: HTMLElement, character: Character, view: unknown = 'studio'): Stage {
  const backdrop = document.createElement('div');
  backdrop.className = 'stage-view';
  const walker = document.createElement('div');
  walker.className = 'walker';
  stage.replaceChildren(backdrop, walker);

  let scene: ReturnType<typeof paintedView>;

  function setView(next: ViewId) {
    backdrop.innerHTML = viewHtml(next);
    stage.dataset.view = next;
    // On a painted view, the character stands on its ground.
    scene = paintedView(next);
    stage.toggleAttribute('data-grounded', Boolean(scene));
    stage.style.setProperty('--light', scene?.light ?? 'none');
    ground();
  }

  /**
   * Puts the feet on the painted scene's ground, at the scene's scale. The picture covers
   * the stage, anchored at the bottom, so it is drawn at least as tall as the stage and
   * as tall as its width needs.
   */
  function ground() {
    if (!scene) return;
    const shown = Math.max(stage.clientHeight, stage.clientWidth / scene.aspect);
    const feet = (1 - scene.ground) * shown; // from the bottom of the stage
    const tall = (scene.figure * shown * 222) / 206; // the figure is 206 of the drawing's 222 units
    stage.style.setProperty('--walker-w', `${((tall * 120) / 222).toFixed(1)}px`);
    stage.style.setProperty('--walker-bottom', `${(feet - (tall * 8) / 222).toFixed(1)}px`);
  }
  new ResizeObserver(ground).observe(stage);

  let x = 0;
  let busy = false;
  let timer = 0;
  let painted = false;
  let player: MotionPlayer | null = null;

  const svg = () => walker.querySelector<SVGSVGElement>('svg.char');

  function draw(next: Character) {
    player?.destroy();
    player = null;
    painted = hasArt(next.cast);
    stage.toggleAttribute('data-painted', painted);
    // A painted character stays on its spot.
    x = 0;
    walker.style.transitionDuration = '0s';
    walker.style.setProperty('--x', '0px');
    walker.style.setProperty('--dir', '1');
    walker.innerHTML = characterSvg(next);
    if (painted && hasArt(next.cast) && !reducedMotion.matches) {
      const clips = motionOf(next.cast);
      if (clips.length) {
        const mounted = mountMotion(
          walker,
          next.cast,
          clips,
          () => svg()?.classList.add('motion-on'),
          () => {
            svg()?.classList.remove('motion-on');
            player = null;
          },
        );
        player = mounted;
      }
    }
  }

  /** A move made of the drawing's own parts, or the painted still poses. */
  function pose(name: Move) {
    const figure = svg();
    if (!figure || reducedMotion.matches) return;
    figure.classList.remove('is-walking', ...Object.keys(MOVE_TIME).map((e) => `emote-${e}`));
    void figure.getBoundingClientRect(); // restart the animation if the same move repeats
    figure.classList.add(`emote-${name}`);
    busy = true;
    window.setTimeout(() => {
      svg()?.classList.remove(`emote-${name}`);
      busy = false;
    }, MOVE_TIME[name]);
  }

  function emote(name?: Move) {
    if (reducedMotion.matches) return;
    if (player?.busy()) return;
    if (player) {
      // Moves the clips do not have fall back to a wave.
      const clip = name && player.has(name) ? name : pick(TAP_CLIPS.filter((c) => player!.has(c)).concat('wave'));
      if (player.play(clip)) return;
    }
    if (busy) return;
    if (painted) pose(name && (STILL_MOVES as readonly string[]).includes(name) ? name : pick(STILL_MOVES));
    else pose(name ?? pick(DRAWN_MOVES));
  }

  function walk() {
    const figure = svg();
    if (!figure) return;
    // Room to roam: the stage's width, less the character's own width and a margin.
    const room = Math.max(0, (stage.clientWidth - walker.clientWidth) / 2 - 12);
    if (room < 20) return emote();
    const target = Math.round((Math.random() * 2 - 1) * room);
    const distance = Math.abs(target - x);
    if (distance < 24) return emote();
    const seconds = distance / 55;
    walker.style.setProperty('--dir', target < x ? '-1' : '1');
    walker.style.transitionDuration = `${seconds}s`;
    walker.style.setProperty('--x', `${target}px`);
    figure.classList.add('is-walking');
    busy = true;
    x = target;
    window.setTimeout(() => {
      svg()?.classList.remove('is-walking');
      busy = false;
    }, seconds * 1000);
  }

  function next() {
    window.clearTimeout(timer);
    const lively = stage.classList.contains('excited');
    const wait = painted ? 5200 + Math.random() * 4800 : lively ? 1600 + Math.random() * 1200 : 3200 + Math.random() * 2800;
    timer = window.setTimeout(next, wait);
    if (busy || reducedMotion.matches || document.hidden) return;
    if (player) {
      if (!player.busy()) player.play(pick(IDLE_CLIPS.filter((c) => player!.has(c)).concat('wave')));
    } else if (painted) {
      // Still poses: an occasional, gentle move. Mostly it just breathes and blinks.
      if (Math.random() < 0.5) emote();
    } else if (Math.random() < 0.45) walk();
    else emote();
  }

  stage.addEventListener('pointerenter', () => {
    stage.classList.add('excited');
    if (!busy) emote(painted ? 'wave' : undefined);
  });
  stage.addEventListener('pointerleave', () => stage.classList.remove('excited'));
  stage.addEventListener('click', () => emote());

  setView(isView(view) ? view : 'studio');
  draw(character);
  timer = window.setTimeout(next, 1400);

  return { draw, emote, setView };
}
