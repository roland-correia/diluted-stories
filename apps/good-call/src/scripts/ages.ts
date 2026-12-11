// Only the courses written for the visitor's age (src/lib/ages.ts). The stylesheet
// already hides anything marked data-min-age above html[data-age], before the page
// paints; this keeps <html> in step when the age changes (on the opening screen or the
// profile), and hides what would be left empty: a shelf with no books, an Explore topic
// with no courses, a list of seasons with none.

import { ageOf } from '../lib/ages';
import { PROFILE_EVENT, readProfile } from './store';

const root = document.documentElement;

/** Whether an element is hidden for this visitor's age. */
const tooYoungFor = (el: HTMLElement, age: number | null) => age !== null && Number(el.dataset.minAge ?? 0) > age;

export function applyAge() {
  const band = readProfile().age;
  const age = band ? ageOf(band) : null;
  if (age === null) root.removeAttribute('data-age');
  else root.setAttribute('data-age', String(age));

  // Shelves on the home page: hidden when none of their books are for this age.
  document.querySelectorAll<HTMLElement>('[data-age-shelf]').forEach((shelf) => {
    const books = Array.from(shelf.querySelectorAll<HTMLElement>('[data-book]'));
    shelf.hidden = books.length > 0 && books.every((book) => tooYoungFor(book, age));
  });

  // Explore's topics: hidden when none of the courses in them are for this age.
  const results = Array.from(document.querySelectorAll<HTMLElement>('[data-result] [data-book]'));
  document.querySelectorAll<HTMLElement>('[data-category-filter]').forEach((button) => {
    const inTopic = results.filter((book) => book.dataset.category === button.dataset.categoryFilter);
    const item = button.closest('li') ?? button;
    item.hidden = inTopic.length > 0 && inTopic.every((book) => tooYoungFor(book, age));
  });

  document.dispatchEvent(new CustomEvent(AGE_EVENT));
}

/** Sent after the age is applied, so Explore can count its results again. */
export const AGE_EVENT = 'gc:age';

/** True if this element is for someone older than the visitor. */
export function hiddenByAge(el: HTMLElement): boolean {
  const band = readProfile().age;
  return tooYoungFor(el, band ? ageOf(band) : null);
}

applyAge();
document.addEventListener(PROFILE_EVENT, applyAge);
