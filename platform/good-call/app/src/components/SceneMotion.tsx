// The gentle life in a scene, as on the website (apps/good-call/src/styles/global.css,
// ".scene .twinkle" and the rest): lights twinkle, lamps glow, steam rises, clouds
// drift. The content script marks each moving part with data-motion (and data-delay,
// in seconds); this moves just those parts and leaves the rest of the drawing alone.
//
// One clock serves every scene, at 30 frames a second, and runs only while a moving
// scene is on screen and the app is in front. With reduced motion nothing moves.

import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import { AppState } from 'react-native';
import { parse, SvgAst, type XmlAST } from 'react-native-svg';
import { frameAt, isMotion, type Motion, type Props } from '../../../client/src/scene-frames';

// ---------------------------------------------------------------- the clock

const listeners = new Set<(seconds: number) => void>();
const FRAME = 1000 / 30;
let started = 0;
let last = 0;
let frame: number | null = null;
let active = AppState.currentState !== 'background';

function tick(now: number) {
  frame = null;
  if (!active || !listeners.size) return;
  if (!started) started = now;
  if (now - last >= FRAME) {
    last = now;
    const seconds = (now - started) / 1000;
    listeners.forEach((listener) => listener(seconds));
  }
  frame = requestAnimationFrame(tick);
}

function run() {
  if (frame === null && active && listeners.size) frame = requestAnimationFrame(tick);
}

AppState.addEventListener('change', (state) => {
  active = state === 'active';
  if (active) run();
  else if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
});

function subscribe(listener: (seconds: number) => void) {
  listeners.add(listener);
  run();
  return () => {
    listeners.delete(listener);
  };
}

// ---------------------------------------------------------------- drawing

function Moving({ motion, delay, inner: Inner, children, ...props }: Props & { motion: Motion; delay: number; inner: ComponentType<Props>; children?: ReactNode }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => subscribe(setSeconds), []);
  return (
    <Inner {...props} {...frameAt(motion, seconds, delay, props)}>
      {children}
    </Inner>
  );
}

/** Takes the motion marks off every part, and with `moving` swaps each marked part for one that moves. */
function marks(moving: boolean) {
  const visit = (node: XmlAST) => {
    const { dataMotion, dataDelay, ...props } = node.props as Props;
    if (dataMotion !== undefined || dataDelay !== undefined) {
      node.props = props as XmlAST['props'];
      if (moving && isMotion(dataMotion)) {
        node.props = { ...props, motion: dataMotion, delay: typeof dataDelay === 'number' ? dataDelay : 0, inner: node.Tag } as unknown as XmlAST['props'];
        node.Tag = Moving as unknown as XmlAST['Tag'];
      }
    }
    for (const child of node.children) if (typeof child !== 'string') visit(child);
    return node;
  };
  return visit;
}

/** A scene's drawing, moving unless `still`. */
export function SceneDrawing({ svg, width, height, still }: { svg: string; width: number; height: number; still: boolean }) {
  const ast = useMemo(() => {
    try {
      return parse(svg, marks(!still));
    } catch {
      return null; // A drawing that can't be read leaves the scene's background, as SvgXml did.
    }
  }, [svg, still]);
  return <SvgAst ast={ast} override={{ width, height }} />;
}
