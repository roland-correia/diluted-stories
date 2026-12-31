// Paper falling once over a banner, when something is finished. Nothing falls for anyone
// who asked for less movement, on their device or under Aa.
import { still } from './motion';

const colours = ['#ffc845', '#5fddb0', '#dd5a86', '#4a78e6', '#ffffff', '#8660de'];
const PIECES = 26;

export function celebrate(stage: HTMLElement) {
  stage.querySelector('.confetti')?.remove();
  if (still()) return;
  const fall = document.createElement('span');
  fall.className = 'confetti';
  fall.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < PIECES; i++) {
    const piece = document.createElement('i');
    const wide = 6 + Math.random() * 5;
    const round = i % 3 === 0;
    // Spread out evenly, then nudged, so it never clumps.
    piece.style.cssText = `left:${(i * 100) / PIECES + Math.random() * 4}%;width:${wide}px;height:${round ? wide : wide * 1.7}px;border-radius:${round ? '50%' : '2px'};background:${colours[i % colours.length]};animation-delay:${Math.random() * 0.9}s;--drift:${Math.random() * 40 - 20}px;--turn:${180 + Math.random() * 540}deg`;
    fall.append(piece);
  }
  stage.append(fall);
  setTimeout(() => fall.remove(), 3000);
}
