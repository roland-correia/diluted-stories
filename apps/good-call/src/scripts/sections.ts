// "What you see", under Aa: sections of the spaces that can be switched off, such as the
// community. Kept with the reading settings in gc-settings, as `off`. Base.astro puts the
// list on <html data-off> before the page paints, and the stylesheet hides them.

import { SECTIONS, isSection } from '../lib/spaces';

const KEY = 'gc-settings';
const root = document.documentElement;

function saved(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

/** The sections switched off, as shown on the page now. */
export const offNow = (): string[] => (root.dataset.off ?? '').split(' ').filter(isSection);

export function setSection(id: string, on: boolean) {
  const off = new Set(offNow());
  if (on) off.delete(id);
  else off.add(id);
  const list = SECTIONS.map((section) => section.id).filter((section) => off.has(section));
  root.dataset.off = list.join(' ');
  document.querySelectorAll<HTMLInputElement>(`input[data-section-switch="${id}"]`).forEach((box) => (box.checked = on));
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...saved(), off: list.join(' ') }));
  } catch {
    // Private browsing can block storage. The choice still applies on this page.
  }
}

const off = offNow();
document.querySelectorAll<HTMLInputElement>('input[data-section-switch]').forEach((box) => {
  box.checked = !off.includes(box.dataset.sectionSwitch!);
  box.addEventListener('change', () => setSection(box.dataset.sectionSwitch!, box.checked));
});
