// Brings the character to life on a "stage" ([data-stage]): a member of the painted cast
// (src/lib/cast.ts), standing on its spot, breathing and blinking.
//
// - A tap or click (or Enter, as the stage is a button) makes them do a move: a wave, a
//   cheer, a laugh, a thinking pose or a heart. They never walk about.
// - Left alone for a few seconds, the stage becomes a showroom: the camera glides in to
//   one detail after another (face, hair, top, trousers, shoes), drifting slowly on each,
//   with a caption naming it, then pulls back to the whole figure and starts again. A tap
//   brings the camera straight back and the move plays.
//
// People who ask their device for reduced motion get a still character: no moves and no
// showroom, and the breathing and blinking are switched off in the CSS.

import { castOf, characterSvg } from './avatar';
import type { Character } from '../lib/game';
import { cast, type CastMember, type Shot } from '../lib/cast';

const MOVES = ['wave', 'cheer', 'laugh', 'think', 'heart', 'wave', 'cheer'] as const;
type Move = (typeof MOVES)[number];
const MOVE_TIME: Record<Move, number> = { wave: 1600, cheer: 1300, laugh: 1400, think: 1900, heart: 1500 };

const QUIET = 4500; // how long without a tap before the showroom starts
const TRAVEL = 1700; // the camera's glide from one shot to the next
const HOLD = 2900; // the slow drift on each detail
const WIDE = 3200; // the pause on the whole figure before going round again
const RETURN = 650; // back to the whole figure after a tap

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export interface Stage {
  /** Show the character again after a new choice. */
  draw: (character: Character) => void;
  /** Make the character do a move straight away. */
  emote: (name?: Move) => void;
}

export function mountStage(stage: HTMLElement, character: Character): Stage {
  // The rig is what the camera moves: the character, standing in the middle.
  const rig = document.createElement('div');
  rig.className = 'rig';
  const walker = document.createElement('div');
  walker.className = 'walker';
  rig.append(walker);
  const caption = document.createElement('p');
  caption.className = 'shot-caption';
  caption.setAttribute('aria-hidden', 'true');
  stage.replaceChildren(rig, caption);

  let shots: Shot[] = [];
  let busy = false;
  let showing = false;
  let quiet = 0;
  let step = 0;
  let visible = true;

  const svg = () => walker.querySelector<SVGSVGElement>('svg.char');

  function draw(next: Character) {
    walker.innerHTML = characterSvg(next);
    shots = (cast[castOf(next)] as CastMember).showcase ?? [];
    if (showing) {
      stopShowcase(0);
      wait();
    }
  }

  // ---------------------------------------------------------------- moves

  function emote(name: Move = MOVES[Math.floor(Math.random() * MOVES.length)]) {
    const figure = svg();
    if (!figure || busy || reducedMotion.matches) return;
    figure.classList.remove(...Object.keys(MOVE_TIME).map((m) => `emote-${m}`));
    void figure.getBoundingClientRect(); // restart the animation if the same move repeats
    figure.classList.add(`emote-${name}`);
    busy = true;
    window.setTimeout(() => {
      svg()?.classList.remove(`emote-${name}`);
      busy = false;
    }, MOVE_TIME[name]);
  }

  // ---------------------------------------------------------------- the showroom

  /** Points the camera at a shot (or the whole figure), gliding there over `ms`. */
  function camera(shot: Shot | null, ms: number, drift = 0) {
    rig.style.transition = `transform ${ms}ms ${drift ? 'cubic-bezier(0.3, 0, 0.7, 1)' : 'cubic-bezier(0.45, 0.05, 0.25, 1)'}`;
    if (!shot) {
      rig.style.transform = 'none';
      return;
    }
    // Where the shot's spot is on the rig, and the move that brings it to the middle of
    // the stage, closer by `zoom` (and a touch closer, and a touch across, while drifting).
    const zoom = shot.zoom * (1 + 0.06 * drift);
    const x = walker.offsetLeft + (shot.x / 120) * walker.offsetWidth;
    const y = walker.offsetTop + (shot.y / 222) * walker.offsetHeight;
    const across = drift * stage.clientWidth * 0.015 * (step % 2 ? 1 : -1);
    const tx = stage.clientWidth / 2 - zoom * x + across;
    const ty = stage.clientHeight * 0.47 - zoom * y;
    rig.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${zoom.toFixed(3)})`;
  }

  let timer = 0;
  const after = (ms: number, then: () => void) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(then, ms);
  };

  function say(shot: Shot | null) {
    caption.classList.remove('on');
    if (!shot) return;
    caption.innerHTML = `<span>${shot.label}</span>${shot.detail}`;
    void caption.offsetWidth;
    caption.classList.add('on');
  }

  function next() {
    if (!showing) return;
    if (step >= shots.length) {
      // Back to the whole figure for a moment, then round again.
      step = 0;
      say(null);
      camera(null, TRAVEL);
      after(TRAVEL + WIDE, next);
      return;
    }
    const shot = shots[step];
    say(null);
    camera(shot, TRAVEL);
    after(TRAVEL, () => {
      say(shot);
      camera(shot, HOLD, 1);
      after(HOLD, () => {
        step += 1;
        next();
      });
    });
  }

  function startShowcase() {
    if (showing || !shots.length || reducedMotion.matches || !visible || document.hidden) return;
    showing = true;
    step = 0;
    stage.classList.add('showcase');
    next();
  }

  function stopShowcase(ms = RETURN) {
    window.clearTimeout(timer);
    showing = false;
    say(null);
    stage.classList.remove('showcase');
    camera(null, ms);
  }

  /** Starts the showroom after a quiet moment. */
  function wait() {
    window.clearTimeout(quiet);
    quiet = window.setTimeout(startShowcase, QUIET);
  }

  // ---------------------------------------------------------------- taps

  stage.addEventListener('click', () => {
    if (showing) {
      stopShowcase();
      window.setTimeout(() => emote(), RETURN * 0.6);
    } else emote();
    wait();
  });

  // Rest when nobody can see it.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && showing) stopShowcase(0);
    if (visible) wait();
  }).observe(stage);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && showing) stopShowcase(0);
    if (!document.hidden) wait();
  });

  draw(character);
  wait();

  return { draw, emote };
}
