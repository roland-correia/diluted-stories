// Runs a recap (src/pages/recap/): three questions that are ready to come back, one screen at
// a time, then how they went beside last time. What comes back and when is in src/lib/recap.ts,
// which the app uses too.
//
// Each question is brought in from its own module's page, with its scene, its reasons and who
// to talk to, and src/scripts/scenario.ts makes it work as it does there. Nothing is sent
// anywhere.

import { dayKey } from '../lib/game';
import { answeredAgain, finishedRecap, recapEnd, recapOf, recapOrder, recapWords, type Due } from '../lib/recap';
import { CELEBRATE_EVENT } from './activity';
import { artOf } from './avatar';
import { celebrate } from './confetti';
import './listen';
import './mine';
import { still, toTop } from './motion';
import { putNames } from './names';
import { callLabels, readProgress, readRecaps, SLIDE_EVENT, THINK_EVENT, writeRecaps, type Call } from './progress';
import { setUp } from './scenario';
import { drawScenes } from './scene';
import { catalogue, markAnsweredToday, PROFILE_EVENT, readProfile, type CatalogueModule } from './store';

const page = document.querySelector<HTMLElement>('[data-recap-page]');
if (page) void run(page);

async function run(page: HTMLElement) {
  const $ = <T extends HTMLElement>(name: string) => page.querySelector<T>(`[data-recap-${name}]`)!;
  const stage = $('stage');
  const end = $('end');
  const nav = $('nav');
  const next = $<HTMLButtonElement>('next');
  const label = $('label');
  const help = $('help');
  const today = dayKey();
  const modules = catalogue();
  const due = recapOf(modules, readProgress(), readRecaps(), today);
  const say = (name: 'empty' | 'problem') => {
    $('wait').remove();
    $(name).hidden = false;
  };
  if (!due.length) return say('empty');

  const moduleOf = (item: Due): CatalogueModule => modules.find((module) => module.key === item.module)!;
  /** A module's page, fetched once however many questions come from it. */
  const pages = new Map<string, Promise<Document>>();
  const pageOf = (path: string) => {
    const got = pages.get(path) ?? fetch(path).then(async (answer) => {
      if (!answer.ok) throw new Error(`${path}: ${answer.status}`);
      return new DOMParser().parseFromString(await answer.text(), 'text/html');
    });
    pages.set(path, got);
    return got;
  };

  const results: { item: Due; now: Call }[] = [];
  let slides: { slide: HTMLElement; support: Element[] }[];
  try {
    slides = await Promise.all(due.map(async (item, i) => question(item, i, await pageOf(moduleOf(item).path))));
  } catch {
    $('problem').querySelector('button')!.addEventListener('click', () => location.reload());
    return say('problem');
  }
  $('wait').remove();
  end.before(...slides.map(({ slide }) => slide));
  putNames();
  nav.hidden = false;

  /** One question, ready to be asked again: its answers in a new order, and last time's call kept until today's is made. */
  function question(item: Due, i: number, from: Document) {
    const found = from.querySelector<HTMLElement>(`[data-scenario][data-id="${CSS.escape(item.id)}"]`);
    if (!found) throw new Error(`${item.id} is not on its page`);
    const root = document.importNode(found, true);
    // The recorded voice reads the answers in their usual order, so the device's own reads these.
    for (const el of [root, ...root.querySelectorAll<HTMLElement>('*')]) for (const name of el.getAttributeNames()) if (name.startsWith('data-say')) el.removeAttribute(name);
    root.querySelector('[data-skip]')?.remove();
    const options = Array.from(root.querySelectorAll<HTMLElement>('[data-option]'));
    const inputOf = (option: HTMLElement) => option.querySelector('input')!;
    options.forEach((option) => (inputOf(option).name = `recap-${i}`));
    const places = options.map((option) => Number(inputOf(option).value));
    options[0].parentElement!.append(...recapOrder(item.id, places, today).map((place) => options[places.indexOf(place)]));

    const slide = document.createElement('section');
    slide.className = `deck-card hue-${moduleOf(item).space}`;
    Object.assign(slide.dataset, { slide: '', kind: 'question', recap: '' });
    slide.hidden = true;
    slide.append(root);
    setUp(root, {
      points: false,
      keep: ({ call }) => {
        results.push({ item, now: call });
        // Read again: another tab may have answered something since.
        let recaps = answeredAgain(readRecaps(), item.id, item.last, call, today);
        if (results.length === due.length) recaps = finishedRecap(recaps, today);
        writeRecaps(recaps);
        markAnsweredToday();
        const before = document.createElement('p');
        before.className = 'recap-last';
        before.textContent = `${recapWords.last}: ${callLabels[item.last].toLowerCase()}`;
        root.querySelector('[data-after]')!.prepend(before);
        update();
        document.dispatchEvent(new CustomEvent(PROFILE_EVENT));
      },
    });
    return { slide, support: Array.from(from.querySelectorAll('.reader-foot > *')).map((el) => document.importNode(el, true)) };
  }

  let index = -1;
  const answered = () => results.length > index;
  const atEnd = () => index === slides.length;

  function update() {
    const reached = Math.round(((index + (atEnd() ? 0 : answered() ? 1 : 0)) / slides.length) * 100);
    const bar = $('bar');
    bar.querySelector<HTMLElement>('i')!.style.width = `${reached}%`;
    bar.setAttribute('aria-valuenow', String(reached));
    const waiting = !atEnd() && !answered() && slides[index].slide.querySelector<HTMLElement>('[data-scenario]')!.dataset.thinking === 'true';
    if (waiting) next.setAttribute('aria-disabled', 'true');
    else next.removeAttribute('aria-disabled');
    label.textContent = atEnd() ? 'Home' : answered() ? 'Continue' : waiting ? 'Take a moment' : 'Make the call';
  }

  function show(target: number) {
    index = target;
    const current = atEnd() ? end : slides[index].slide;
    [...slides.map(({ slide }) => slide), end].forEach((slide) => (slide.hidden = slide !== current));
    help.replaceChildren(...(atEnd() ? [] : slides[index].support));
    if (atEnd()) finish();
    else drawScenes(current);
    if (!still()) current.animate([{ opacity: 0, transform: 'translateX(28px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    update();
    document.dispatchEvent(new CustomEvent(SLIDE_EVENT));
    toTop();
    if (index > 0) current.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  }

  function finish() {
    const { title, text } = recapEnd(results.map(({ item, now }) => ({ last: item.last, now })));
    $('title').textContent = title;
    $('text').textContent = text;
    end.querySelector<HTMLImageElement>('img[data-me]')!.src = artOf(readProfile().character.cast);
    const over = [...new Set(results.filter(({ now }) => now !== 'best').map(({ item }) => moduleOf(item)))];
    $('over').hidden = over.length === 0;
    $('links').replaceChildren(
      ...over.map((module) => {
        const link = document.createElement('a');
        link.className = 'btn ghost block';
        link.href = module.path;
        link.textContent = module.name === module.group ? module.name : `${module.group}: ${module.name}`;
        return link;
      }),
    );
    if (!over.length) celebrate(end.querySelector<HTMLElement>('.stage')!);
    document.dispatchEvent(new CustomEvent(CELEBRATE_EVENT));
  }

  next.addEventListener('click', () => {
    if (atEnd()) location.href = page.querySelector<HTMLAnchorElement>('.reader-bar a')!.href;
    else if (answered()) show(index + 1);
    else slides[index].slide.querySelector<HTMLFormElement>('[data-quiz]')!.requestSubmit();
  });
  // The pause to think starts and ends.
  stage.addEventListener(THINK_EVENT, () => index >= 0 && update());
  show(0);
}
