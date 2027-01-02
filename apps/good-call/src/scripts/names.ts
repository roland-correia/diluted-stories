// Puts the visitor's name into every question on the page: "What is the best
// call, Sam?". Their character is put into the scenes by src/scripts/scene.ts.
// Nothing changes until they have given a name, or where someone in the situation has the
// same one: "You are meeting Sam. What is the best call, Sam?" would be confusing.

import { PROFILE_EVENT, readProfile } from './store';

/** Whether `text` mentions `name`, other than in the question this script wrote. */
const named = (text: string, name: string) => {
  const plain = name.toLowerCase();
  return text.toLowerCase().replaceAll(`, ${plain}?`, '').split(/[^\p{L}'-]+/u).some((word) => word === plain || word === `${plain}'s`);
};

export function putNames() {
  const name = readProfile().character.name.trim();
  document.querySelectorAll<HTMLElement>('legend[data-question]').forEach((legend) => {
    const question = legend.dataset.question!;
    const taken = named(legend.closest<HTMLElement>('[data-slide], article, main')?.innerText ?? '', name);
    // Only questions that end in a question mark can take a name: "What is the best call, Sam?"
    legend.textContent = name && !taken && question.endsWith('?') ? `${question.slice(0, -1)}, ${name}?` : question;
  });
}

putNames();
document.addEventListener(PROFILE_EVENT, putNames);
