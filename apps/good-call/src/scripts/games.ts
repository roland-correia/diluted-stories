// Plays a game (src/pages/games/): draws each question, takes the answer, explains it, and
// saves how it went (gc-games). The questions, the marking and what comes back are in
// src/lib/games, which the app runs too. Only the questions for the game being played are
// fetched, and nothing is sent anywhere.

import { HOLD, layerSvg } from '../lib/driving/layers';
import { gameOf, LEVELS } from '../lib/games/list';
import { load } from '../lib/games/load';
import { explain, gamesFor, howTo, levelOf, mixGames, Round, roundUp, setLevel, wraps, type Answer, type Feedback, type Play } from '../lib/games/practice';
import { chartValue, describe, spoken } from '../lib/games/say';
import type { Figure, GameId, HazardQuestion, Level, OrderQuestion, Picture, Question, RotaQuestion } from '../lib/games/types';
import { isWords, setWords, type SpaceWord } from '../lib/games/words';
import { isGame } from '../lib/games/record';
import { figureSvg } from '../lib/games/figures';
import { challengeScore, finished } from '../lib/games/sittings';
import { dayKey } from '../lib/game';
import { challengeGame, weekKey } from '../lib/week';
import { href } from '../lib/paths';
import { markAnsweredToday, PROFILE_EVENT, readGames, readProfile, visitorAge, writeGames } from './store';
import { artOf } from './avatar';
import { celebrate } from './confetti';
import { CELEBRATE_EVENT } from './activity';
import { play as playLayers, step as stepLayers } from './layers';
import { still } from './motion';
import { canSpeak, onVoiceState, speak, stopSpeaking, unlockAudio, voiceState } from './voice';

type Child = Node | string | false | undefined | null;
type Props = Record<string, string | boolean | number | undefined | ((event: Event) => void)>;

/** A small element maker. Text is always set as text, never as HTML. */
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (typeof value === 'function') el.addEventListener(key.slice(2), value);
    else if (value === true) el.setAttribute(key, '');
    else if (value !== undefined && value !== false) el.setAttribute(key, String(value));
  }
  el.append(...children.filter((c): c is Node | string => Boolean(c)));
  return el;
}
function drawing(f: Figure, className = 'figure') {
  const el = h('span', { class: className, 'aria-hidden': 'true' });
  el.innerHTML = figureSvg(f); // our own drawing, from numbers
  return el;
}
const hidden = (text: string) => h('span', { class: 'visually-hidden' }, text);
const MARK = { best: '✓', okay: '~', risky: '✕' };

const root = document.querySelector<HTMLElement>('[data-game]');
if (root) setUp(root);

function setUp(root: HTMLElement) {
  const id = root.dataset.game!;
  const game: Play = isGame(id) ? id : id === 'challenge' ? id : 'mix';
  const intro = root.querySelector<HTMLElement>('[data-game-intro]')!;
  const play = root.querySelector<HTMLElement>('[data-game-play]')!;
  const form = root.querySelector<HTMLFormElement>('[data-game-setup]')!;
  const clockBox = form.elements.namedItem('clock') as HTMLInputElement;
  let round: Round;
  let inTime = 0;
  /** Seconds left: for this question, or for the whole of a practice test. */
  let left = 0;
  let stopClock = () => {};

  form.hidden = false;
  form.inert = false;
  const showSetup = () => {
    const record = readGames();
    clockBox.checked = record.clock;
    if (isGame(game)) form.querySelectorAll<HTMLInputElement>('[name=level]').forEach((input) => (input.checked = Number(input.value) === levelOf(record, game)));
  };
  /** What is in today's mix, or this week's challenge, and how the challenge went. */
  const showInside = () => {
    if (isGame(game)) return;
    const record = readGames();
    const [week, subject] = [weekKey(), challengeGame()];
    const inside: string[] = game === 'mix' ? mixGames(record, dayKey()) : [subject];
    const list = root.querySelector<HTMLElement>('[data-game-inside]')!;
    const rows = Array.from(list.children) as HTMLElement[];
    rows.forEach((row) => (row.hidden = !inside.includes(row.dataset.inside!)));
    list.append(...rows.sort((a, b) => inside.indexOf(a.dataset.inside!) - inside.indexOf(b.dataset.inside!)));
    if (game !== 'challenge') return;
    root.className = `game hue-${gameOf(subject).space}`;
    const score = root.querySelector<HTMLElement>('[data-challenge-score]')!;
    const done = record.challenges[week];
    score.hidden = !done;
    if (done) score.textContent = challengeScore(done);
  };
  showInside();
  showSetup();
  // The questions come while the first screen is being read, so there is nothing to wait for.
  const fetched = () => load(gamesFor(game, readGames(), dayKey()));
  fetched().catch(() => {});
  const problem = root.querySelector<HTMLElement>('[data-game-problem]')!;
  problem.querySelector('button')!.addEventListener('click', () => location.reload());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void start((event as SubmitEvent).submitter?.hasAttribute('data-mock'));
  });

  const save = (record: ReturnType<typeof readGames>) => {
    writeGames(record);
    document.dispatchEvent(new CustomEvent(PROFILE_EVENT));
  };

  let starting = false;
  async function start(mock = false) {
    if (starting) return;
    starting = true;
    try {
      await fetched();
    } catch {
      problem.hidden = false;
      problem.scrollIntoView({ block: 'nearest' });
      return;
    } finally {
      starting = false;
    }
    let record = { ...readGames(), clock: clockBox.checked };
    const chosen = Number(new FormData(form).get('level')) as Level;
    if (isGame(game) && chosen && chosen !== levelOf(record, game)) record = setLevel(record, game, chosen);
    save(record);
    // The key words, for the visitor's age.
    const words = document.querySelector('[data-words]')?.textContent;
    if (words && isGame(game) && isWords(game)) setWords(game, (JSON.parse(words) as SpaceWord[]).filter((word) => word.ages.includes(visitorAge())));
    round = new Round(game, record, dayKey(), String(Date.now()), new Date(), mock);
    inTime = 0;
    left = mock ? gameOf(game as GameId).mock!.seconds : 0;
    intro.hidden = true;
    play.hidden = false;
    next();
  }

  const bar = h('i');
  const progress = h('div', { class: 'game-bar', role: 'progressbar', 'aria-label': 'How far through', 'aria-valuemin': 0, 'aria-valuemax': 100 }, bar);
  function fill() {
    const done = Math.round((round.results.length / round.length) * 100);
    bar.style.width = `${done}%`;
    progress.setAttribute('aria-valuenow', String(done));
  }

  /** Moves to the top of what is new, and tells a screen reader where it is. */
  function goTo(el: HTMLElement, block: ScrollLogicalPosition = 'start') {
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block });
  }

  function listenButton(text: () => string[]) {
    if (!canSpeak()) return null;
    const label = h('span', {}, 'Listen');
    const button = h('button', { type: 'button', class: 'iconbtn', onclick: () => {
      if (voiceState().status !== 'idle') return stopSpeaking();
      unlockAudio();
      void speak({ clips: undefined, text });
    } }, label);
    stopListening();
    stopListening = onVoiceState((state) => (label.textContent = state.status === 'idle' ? 'Listen' : 'Stop'));
    return button;
  }
  let stopListening = () => {};
  addEventListener('pagehide', stopSpeaking);

  function next() {
    stopSpeaking();
    const q = round.next(readGames());
    if (!q) return finish();
    const g = gameOf(q.game);
    const card = h('section', { class: 'game-q', tabindex: '-1', 'aria-label': g.name });
    const after = h('div', { class: 'game-after' });
    const said = { text: () => spoken(q) };
    if (!round.mock) left = g.seconds;
    let answered = false;
    const clock = h('span', { class: 'game-time' });
    const late = h('p', { class: 'fine', role: 'status' });
    stopClock();
    if (round.mock || readGames().clock) {
      const show = () => (clock.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : "Time's up");
      show();
      const timer = setInterval(() => {
        if (document.visibilityState === 'hidden') return;
        left -= 1;
        show();
        if (left > 0) return;
        late.textContent = "That's the time. Carry on if you like: your answer still counts.";
        clearInterval(timer);
      }, 1000);
      stopClock = () => clearInterval(timer);
    }

    const done = (answer: Answer, helped = false) => {
      if (answered) return;
      answered = true;
      stopClock();
      stopSpeaking();
      late.remove();
      const f = explain(q, answer);
      const right = f.right && !helped;
      if (left > 0 && right) inTime += 1;
      const marked = round.answer(readGames(), right, f.call);
      markAnsweredToday();
      save(marked.record);
      card.classList.add('locked');
      fill();
      const notes = [
        helped && f.right ? 'You used a step, so this kind will come back tomorrow.' : '',
        marked.moved ? (right ? `That's three in a row. You're moving up to ${LEVELS[marked.moved]}.` : `Let's take it back to ${LEVELS[marked.moved]} for a while.`) : '',
        marked.back ? 'One more like this will come up before the end.' : '',
      ].filter(Boolean);
      const head = h('h2', { class: 'game-verdict', tabindex: '-1' }, h('span', { class: 'why-mark', 'aria-hidden': 'true' }, MARK[f.call]), h('span', {}, f.title));
      after.replaceChildren(
        feedback(head, f, notes),
        h('button', { type: 'button', class: 'btn block', onclick: next }, round.results.length < round.length ? 'Next' : 'Finish'),
      );
      said.text = () => [`${f.title}.`, ...f.notes, ...(f.answer ? [`The answer: ${f.answer.option.text ?? describe(f.answer.option.figure!)}.`, f.answer.why] : []), ...f.method, ...notes];
      goTo(head, 'center');
    };

    card.append(
      ...[
        h('p', { class: 'kicker' }, g.name),
        ...(q.scene ?? []).map((text) => h('p', { class: 'game-scene' }, text)),
        q.table && table(q),
        q.program && h('div', { class: 'game-program' }, h('b', {}, q.program.caption), h('ol', {}, ...q.program.lines.map((line) => h('li', {}, line)))),
        q.chart && chart(q),
        q.chat && chat(q),
        q.picture && picture(q.picture),
        q.figures && figures(q),
        q.kind === 'rota' && h('ul', { class: 'signs game-clues' }, ...q.clues.map((c) => h('li', {}, c.text))),
        body(q, done),
        late,
      ].filter((x): x is HTMLElement => Boolean(x)),
      after,
    );
    play.replaceChildren(h('div', { class: 'game-top' }, progress, clock, listenButton(() => said.text())), card);
    fill();
    goTo(card);
  }

  // ---------------------------------------------------------- what is asked

  function table(q: Question) {
    const t = q.table!;
    return h('div', { class: 'game-table' }, h('table', {},
      h('caption', {}, t.caption),
      h('thead', {}, h('tr', {}, ...t.head.map((cell) => h('th', { scope: 'col' }, cell)))),
      h('tbody', {}, ...t.rows.map((row) => h('tr', {}, ...row.map((cell, i) => (i ? h('td', {}, cell) : h('th', { scope: 'row' }, cell)))))),
    ));
  }

  // Bars across, each with its number. A scale that doesn't start at 0 says where it does start.
  function chart(q: Question) {
    const c = q.chart!;
    return h('figure', { class: 'game-chart' },
      h('figcaption', {}, c.caption),
      h('ul', {}, ...c.bars.map((bar) => h('li', {}, h('span', {}, bar.label, hidden(':')), h('b', {}, chartValue(c, bar.value)), h('i', { 'aria-hidden': 'true', style: `--long: ${((bar.value - c.from) / (c.to - c.from)) * 100}%` })))),
      h('p', { class: 'scale' }, hidden('The scale goes from '), h('span', {}, String(c.from)), hidden(' to '), h('span', {}, chartValue(c, c.to))),
    );
  }

  function chat(q: Question) {
    const { with: who, lines } = q.chat!;
    // In a conversation the scene has said who it is. Otherwise the message does.
    const talk = q.game === 'customers';
    const name = talk ? who.split(',')[0] : who;
    return h('figure', { class: 'chat', 'aria-label': talk ? `Talking with ${name}` : `Message from ${name}` }, h('ol', { class: 'chat-thread' },
      ...lines.map((line) => h('li', { class: `chat-msg ${line.from === 'me' ? 'mine' : 'theirs'}` }, talk ? hidden(line.from === 'me' ? 'You: ' : `${name}: `) : h('b', { class: 'chat-name' }, name), line.text)),
    ));
  }

  function picture({ svg, says, wide }: Picture) {
    const el = h('span', { class: wide ? 'game-picture wide' : 'game-picture', role: 'img', 'aria-label': says });
    el.innerHTML = svg; // our own drawing
    return el;
  }

  function figures(q: Question) {
    const { items, grid } = q.figures!;
    return h('ol', { class: grid ? 'figure-grid' : 'figure-row' },
      ...items.map((f) => h('li', {}, drawing(f), hidden(`${describe(f)}.`))),
      h('li', { class: 'gap' }, h('span', { 'aria-hidden': 'true' }, '?'), hidden('The missing one.')),
    );
  }

  function ask(q: Question) {
    const how = howTo(q);
    return [h('legend', {}, q.ask), how && h('p', { class: 'fine' }, how)];
  }

  function body(q: Question, done: (answer: Answer, helped?: boolean) => void): HTMLElement {
    if (q.kind === 'rota') return rota(q, done);
    if (q.kind === 'order') return order(q, done);
    if (q.kind === 'hazard') return film(q, done);
    const check = h('button', { class: 'btn block' }, 'Check');
    const form = h('form', { class: 'game-form' });
    const set = h('fieldset', {}, ...ask(q));
    form.append(set, check);

    if (q.kind === 'choice') {
      const drawn = Boolean(q.options[0].figure);
      check.disabled = true;
      const list = h('div', { class: drawn ? 'figure-options' : 'game-options' }, ...q.options.map((o, i) =>
        h('div', { class: drawn ? 'opt figure-opt' : 'opt' }, h('label', {},
          h('input', { type: 'radio', name: 'answer', value: i, onchange: () => (check.disabled = false) }),
          o.figure ? drawing(o.figure) : h('span', {}, o.text),
          o.figure && hidden(describe(o.figure)),
        )),
      ));
      set.append(list);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const choice = Number(new FormData(form).get('answer'));
        lock(form);
        const cards = Array.from(list.children) as HTMLElement[];
        cards[choice].classList.add('chosen');
        cards.forEach((card, i) => {
          const best = q.options[i].call === 'best';
          if (!best && i !== choice) return;
          card.dataset.call = best ? 'best' : q.options[i].call;
          card.querySelector('label')!.append(h('em', { class: 'game-tag' }, best ? (i === choice ? 'Your answer: right' : 'The answer') : 'Your answer'));
        });
        done({ choice });
      });
      return form;
    }

    // Checking: a record and its copy, line by line.
    const maybeNone = q.level === 3;
    const boxes = q.rows.map((_, i) => h('input', { type: 'checkbox', value: i, onchange: () => update() }));
    const update = () => {
      const some = boxes.some((box) => box.checked);
      check.disabled = !some && !maybeNone;
      check.textContent = some || !maybeNone ? 'Check' : 'It all matches';
    };
    const rows = q.rows.map((row, i) => h('div', { class: 'opt check-row' }, h('label', {}, boxes[i], h('span', {},
      h('small', {}, row.label),
      h('span', { class: 'check-pair' }, hidden('Original: '), h('b', {}, wraps(row.original)), hidden('. Copy: '), h('b', {}, wraps(row.copy))),
    ))));
    set.append(h('p', { class: 'fine' }, 'The original is above, and the copy is below it.'), ...rows);
    update();
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const chosen = boxes.flatMap((box, i) => (box.checked ? [i] : []));
      lock(form);
      q.rows.forEach((row, i) => {
        const marked = boxes[i].checked;
        if (!row.why && !marked) return;
        rows[i].classList.add('chosen');
        rows[i].dataset.call = row.why && marked ? 'best' : 'risky';
        rows[i].querySelector('label > span')!.append(h('em', { class: 'game-tag' }, row.why ? (marked ? 'You found it' : 'This one got through') : 'This one matches'));
      });
      done({ rows: chosen });
    });
    return form;
  }

  function lock(form: HTMLFormElement) {
    form.querySelectorAll('input').forEach((input) => (input.disabled = true));
    form.querySelectorAll<HTMLElement>(':scope > .btn').forEach((button) => button.remove());
  }

  // Put things in order: each one chosen takes the next free place.
  function order(q: OrderQuestion, done: (answer: Answer) => void) {
    const picked: number[] = [];
    const check = h('button', { type: 'button', class: 'btn block', disabled: true, onclick: () => {
      set.querySelector('.order-list')!.replaceWith(h('ol', { class: 'order-list' }, ...q.items.map((item, i) => {
        const same = picked[i] === i;
        return h('li', { class: 'order-item', 'data-call': same ? 'best' : 'risky' }, h('b', { class: 'order-place' }, q.slots[i]), h('span', {}, item.text), h('small', {}, item.why), !same && h('em', { class: 'game-tag' }, `You had it as "${q.slots[picked.indexOf(i)]}"`));
      })));
      set.querySelector('p.fine')?.remove();
      check.remove();
      done({ order: picked });
    } }, 'Check');
    const buttons = q.shown.map((item) => h('button', { type: 'button', class: 'order-item', 'aria-pressed': 'false', onclick: () => {
      const at = picked.indexOf(item);
      if (at >= 0) picked.splice(at, 1);
      else picked.push(item);
      draw();
    } }, h('b', { class: 'order-place' }), h('span', {}, q.items[item].text)));
    const draw = () => {
      buttons.forEach((button, i) => {
        const at = picked.indexOf(q.shown[i]);
        button.setAttribute('aria-pressed', String(at >= 0));
        button.firstElementChild!.textContent = at >= 0 ? q.slots[at] : '';
      });
      check.disabled = picked.length < q.items.length;
    };
    const set = h('fieldset', {}, ...ask(q), h('div', { class: 'order-list' }, ...buttons));
    return h('div', { class: 'game-form' }, set, check);
  }

  // Rota: people down the side, days along the top.
  function rota(q: RotaQuestion, done: (answer: Answer, helped?: boolean) => void) {
    type Cell = '' | 'no' | 'yes';
    const cells: Cell[][] = q.people.map(() => q.days.map(() => ''));
    let step = 0;
    let helped = false;
    const steps = h('ol', { class: 'rota-steps', 'aria-live': 'polite' });
    const buttons = q.people.map((_, p) => q.days.map((_, d) => h('button', { type: 'button', class: 'rota-cell', onclick: () => {
      const now = cells[p][d];
      set(p, d, now === '' ? 'no' : now === 'no' ? 'yes' : '');
      draw();
    } })));
    const place = (p: number) => cells[p].indexOf('yes');
    function set(p: number, d: number, to: Cell) {
      // One day each, and one person a day.
      if (to === 'yes') {
        cells[p] = cells[p].map((c) => (c === 'yes' ? '' : c));
        cells.forEach((row) => row[d] === 'yes' && (row[d] = ''));
      }
      cells[p][d] = to;
    }
    const check = h('button', { type: 'button', class: 'btn block', disabled: true, onclick: () => {
      const days = q.people.map((_, p) => place(p));
      buttons.flat().forEach((button) => (button.disabled = true));
      q.people.forEach((_, p) => q.days.forEach((_, d) => {
        cells[p][d] = q.solution[p] === d ? 'yes' : '';
        buttons[p][d].dataset.was = days[p] === d && q.solution[p] !== d ? 'wrong' : '';
      }));
      draw();
      actions.remove();
      steps.remove();
      done({ days }, helped);
    } }, 'Check');
    const hint = h('button', { type: 'button', class: 'btn ghost block', onclick: () => {
      const s = q.steps[step++];
      if (s.person >= 0) {
        set(s.person, s.day, 'yes');
        helped = true;
      }
      steps.append(h('li', {}, s.why));
      hint.hidden = step >= q.steps.length;
      draw();
    } }, 'Show me a step');
    function draw() {
      q.people.forEach((person, p) => q.days.forEach((day, d) => {
        const c = cells[p][d];
        // A day that is taken is out for everybody else.
        const out = !c && (place(p) >= 0 || cells.some((row) => row[d] === 'yes'));
        const button = buttons[p][d];
        button.dataset.state = c || (out ? 'out' : '');
        button.textContent = c === 'yes' ? '✓' : c === 'no' ? '✕' : out ? '·' : '';
        button.setAttribute('aria-label', `${person}, ${day}: ${c === 'yes' ? 'works' : c === 'no' ? "can't" : out ? 'taken' : 'not marked'}${button.dataset.was === 'wrong' ? '. You chose this day' : ''}`);
      }));
      check.disabled = q.people.some((_, p) => place(p) < 0);
    }
    const actions = h('div', { class: 'game-actions' }, hint, check);
    const box = h('fieldset', {}, ...ask(q), h('table', { class: 'rota', style: `--days: ${q.days.length}` },
      h('thead', {}, h('tr', {}, h('td', {}), ...q.days.map((day) => h('th', { scope: 'col' }, h('abbr', { title: day }, day.slice(0, 3)))))),
      h('tbody', {}, ...q.people.map((person, p) => h('tr', {}, h('th', { scope: 'row' }, person), ...buttons[p].map((button) => h('td', {}, button))))),
    ));
    draw();
    return h('div', { class: 'game-form' }, box, steps, actions);
  }

  // A road that moves. It starts when it is asked to, each press leaves a flag, and it is marked
  // at the end, with the first sign of danger shown in a ring.
  function film(q: HazardQuestion, done: (answer: Answer) => void) {
    const road = h('div', { class: 'film', role: 'img' });
    const gone = h('i', { class: 'film-gone' });
    const line = h('div', { class: 'film-line', 'aria-hidden': 'true' }, gone);
    const at = (seconds: number) => `${(seconds / q.seconds) * 100}%`;
    const first = () => {
      road.innerHTML = q.film.map(layerSvg).join(''); // our own drawing
      road.setAttribute('aria-label', "The road ahead, from the driver's seat");
    };
    let presses: number[] = [];
    let began = 0;
    let stop: (() => void) | undefined;
    const end = () => {
      stop = undefined;
      gone.getAnimations().forEach((animation) => animation.cancel());
      document.removeEventListener('visibilitychange', away);
    };
    /** Runs it from the start. If the page is left part way through, it goes back to the start. */
    const run = (then: () => void, left: () => void) => {
      first();
      away = () => {
        if (document.visibilityState !== 'hidden' || !stop) return;
        stop();
        end();
        left();
      };
      document.addEventListener('visibilitychange', away);
      began = performance.now();
      const over = () => {
        end();
        then();
      };
      stop = still() ? stepLayers(road, q.seconds, over) : playLayers(road, over);
      gone.animate([{ width: '0%' }, { width: '100%' }], { duration: q.seconds * 1000, easing: still() ? `steps(${Math.round(q.seconds / HOLD)})` : 'linear' });
    };
    let away = () => {};
    const press = () => {
      if (!stop || again.isConnected) return;
      const time = (performance.now() - began) / 1000;
      presses.push(time);
      line.append(h('b', { class: 'film-flag', style: `left: ${at(time)}` }));
    };
    const reveal = () => {
      road.innerHTML = q.reveal!.svg; // our own drawing
      road.setAttribute('aria-label', q.reveal!.says);
    };
    const finish = (skipped = false) => {
      reveal();
      line.prepend(h('i', { class: 'film-window', style: `left: ${at(q.from)}; width: ${at(q.to - q.from)}` }));
      main.remove();
      skip.remove();
      box.querySelector('p.fine')?.remove();
      box.append(h('p', { class: 'fine' }, presses.length ? 'The ring shows the first sign. The bar shows when you could have seen it, and your flags.' : 'The ring shows the first sign. The bar shows when you could have seen it.'), again);
      done({ presses, skipped });
    };
    const main = h('button', { type: 'button', class: 'btn block', onclick: () => {
      if (stop) return press();
      presses = [];
      main.textContent = 'Danger';
      skip.hidden = true;
      run(finish, () => {
        line.querySelectorAll('.film-flag').forEach((flag) => flag.remove());
        main.textContent = 'Play';
        skip.hidden = false;
      });
    } }, 'Play');
    const skip = h('button', { type: 'button', class: 'btn ghost block', onclick: () => finish(true) }, 'Show me the answer');
    const again = h('button', { type: 'button', class: 'btn ghost block', onclick: () => {
      if (stop) return;
      again.disabled = true;
      const back = () => {
        reveal();
        again.disabled = false;
      };
      run(back, back);
    } }, 'Watch it again');
    road.addEventListener('click', press);
    first();
    const box = h('fieldset', {}, ...ask(q), road, line);
    return h('div', { class: 'game-form' }, box, h('div', { class: 'game-actions' }, main, skip));
  }

  // ---------------------------------------------------------- after the answer

  function feedback(head: HTMLElement, f: Feedback, extra: string[]) {
    return h('div', { class: 'why game-why', 'data-call': f.call },
      head,
      ...f.notes.map((note) => h('p', {}, note)),
      f.answer && h('div', { class: 'game-answer' },
        h('b', {}, 'The answer'),
        f.answer.option.figure ? drawing(f.answer.option.figure) : h('p', {}, f.answer.option.text),
        f.answer.option.figure && hidden(describe(f.answer.option.figure)),
        h('p', {}, f.answer.why)),
      f.reveal && h('div', { class: 'game-answer' }, h('b', {}, f.reveal.name), picture(f.reveal)),
      f.method.length > 0 && h('div', { class: 'game-method' }, h('b', {}, f.how), h('ul', { class: 'signs' }, ...f.method.map((line) => h('li', {}, line)))),
      f.others.length > 0 && h('details', {}, h('summary', {}, f.others.length > 1 ? 'Why not the others?' : 'Why not the other one?'),
        h('ul', {}, ...f.others.map((o) => h('li', {}, o.figure ? drawing(o.figure, 'figure small') : h('b', {}, o.text), o.figure && hidden(`${describe(o.figure)}. `), h('span', {}, o.why))))),
      h('p', { class: 'game-skill' }, `This practised: ${f.skill}`),
      ...extra.map((note) => h('p', { class: 'game-note' }, note)),
    );
  }

  function finish() {
    stopClock();
    const { title, text, strong, again } = { ...roundUp(round.results, game, round.mock, round.mock && left <= 0), ...round.ending };
    const record = readGames();
    const list = (name: string, items: string[]) => items.length > 0 && h('div', { class: 'group' }, h('h3', {}, name), h('ul', { class: 'signs' }, ...items.map((item) => h('li', {}, item))));
    const hero = root.querySelector<HTMLTemplateElement>('[data-game-hero]')!.content.firstElementChild!.cloneNode(true) as HTMLElement;
    const head = hero.querySelector('h2')!;
    head.textContent = title;
    hero.querySelector('p')!.textContent = text;
    hero.querySelector('img')!.src = artOf(readProfile().character.cast);
    play.replaceChildren(h('section', { class: 'game-end' },
      hero,
      !isGame(game) && h('p', { class: 'notice' }, finished[game].text, h('span', { 'data-reward': true }, ` ${finished[game].earned}`)),
      list('Going well', strong),
      list(game === 'challenge' || game === 'stories' ? 'To go over' : 'Coming back tomorrow', again),
      record.clock && !round.mock && h('p', { class: 'fine' }, `Right and inside the time: ${inTime} of ${round.results.length}.`),
      h('button', { type: 'button', class: 'btn block', onclick: () => {
        showSetup();
        start(round.mock);
      } }, round.mock ? 'Try again' : game === 'stories' ? 'Another story' : 'Play again'),
      game === 'challenge' && h('a', { class: 'btn ghost block', href: href(`/games/${round.results[0].question.game}/`) }, `Play ${gameOf(round.results[0].question.game).name}`),
      h('a', { class: 'btn ghost block', href: href(`/spaces/${isGame(game) ? gameOf(game).space : 'work'}/games/`) }, 'Choose another game'),
    ));
    goTo(head, 'center');
    // Nothing to come back to tomorrow: paper falls.
    if (!again.length) celebrate(hero);
    document.dispatchEvent(new CustomEvent(CELEBRATE_EVENT));
  }
}
