// Every module has everything it needs, for everyone who can see it, and everything that moved
// when courses became spaces still leads somewhere.

import '../server/scripts/website-hooks.ts';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { lib, questionCount, questions, slugOf, web, type Entry } from '../server/scripts/website-content.ts';

const { sets, categories, calls } = await lib('site.ts');
const { spaces } = await lib('spaces.ts');
const { AGE_BANDS, suits } = await lib('ages.ts');
const { moduleIcon } = await lib('module-icons.ts');
const { sceneFor, sceneForModule } = await lib('scene-map.ts');
const { teachingOf, cuesFor } = await lib('modules.ts');
const { takeawaysFor, learnedByAge } = await lib('takeaways.ts');
const { talkFor } = await lib('talk.ts');
const { movedCourses, movedModules, movedQuestions, pathOfKey } = await lib('moved.ts');
const { characters, DEFAULT_CHARACTER, EYES, PORTRAIT } = await lib('characters.ts');

const listed = Object.keys(sets).flatMap((set) => Object.keys(categories[set]).map((module) => ({ key: `${set}/${module}`, set, module, entries: questions(set, module) })));
/** Modules whose questions are all still drafts are not on the site. */
const live = listed.filter((m) => m.entries.length > 0);
const agesOf = (entry: Entry) => ({ minAge: entry.data.minAge, maxAge: entry.data.maxAge });

test('every question is in a module, once', () => {
  assert.equal(
    live.reduce((sum, m) => sum + m.entries.length, 0),
    questionCount,
  );
  const situations = live.flatMap((m) => m.entries.map((e) => e.data.situation.trim()));
  assert.equal(new Set(situations).size, situations.length, 'the same situation is used twice');
  const titles = live.flatMap((m) => m.entries.map((e) => e.data.title.trim().toLowerCase()));
  const twice = titles.filter((title, i) => titles.indexOf(title) !== i);
  assert.deepEqual(twice, [], 'the same title is used twice');
});

// Someone who only looks at how long the answers are should do no better than guessing.
// Assessments is let off until its answers are recorded again: a clip has to match its words.
test('the length of an answer never gives away the best one', () => {
  const waiting = ['work-tests'];
  for (const set of Object.keys(sets).filter((id) => !waiting.includes(id))) {
    const entries = live.filter((m) => m.set === set).flatMap((m) => m.entries);
    if (entries.length < 7) continue;
    const place = (e: Entry) => {
      const size = (o: any) => o.text.length;
      const best = size(e.data.options.find((o: any) => o.call === 'best'));
      const rest = e.data.options.filter((o: any) => o.call !== 'best').map(size);
      return best > Math.max(...rest) ? 'longest' : best < Math.min(...rest) ? 'shortest' : 'between';
    };
    for (const where of ['longest', 'shortest']) {
      const share = entries.filter((e) => place(e) === where).length / entries.length;
      assert.ok(share <= 0.5, `${set}: the best answer is the ${where} in ${Math.round(share * 100)}%`);
    }
  }
});

test('every module has an icon, a scene, an idea, a habit, key words and something to remember', () => {
  for (const { key, set, module, entries } of live) {
    assert.match(moduleIcon(set, module), /^</, key);
    assert.ok(sceneForModule(set, module).setting, key);
    for (const entry of entries) assert.ok(sceneFor(entry.id, set, module, entry.data.scene).setting, entry.id);
    const teaching = teachingOf(set, module);
    assert.ok(teaching.lead[0].length > 20, `${key}: idea`);
    assert.ok(teaching.habit.name && teaching.habit.text.length > 20, `${key}: habit`);
    assert.equal(cuesFor(set, module).length, 2, `${key}: moments for the habit`);
    const takeaways = takeawaysFor(set, module, entries.map(slugOf));
    assert.ok(takeaways.words.length >= 2, `${key}: key words`);
  }
});

test('whatever their age, nobody opens a module that is nearly empty or ends with nothing', () => {
  for (const { age, id } of AGE_BANDS) {
    for (const { key, set, module, entries } of live) {
      const seen = entries.filter((entry) => suits(agesOf(entry), age));
      if (seen.length === 0) continue;
      assert.ok(seen.length >= 2, `${key} has ${seen.length} question for ${id}`);
      const byAge = learnedByAge(takeawaysFor(set, module, entries.map(slugOf)).learned, (slug: string) => agesOf(entries.find((e) => slugOf(e) === slug)!));
      assert.ok(byAge.some((lesson: any) => lesson.ages.includes(age)), `${key} leaves ${id} with nothing to remember`);
    }
    for (const space of spaces.filter((s: any) => s.minAge <= age)) {
      assert.ok(live.some((m) => sets[m.set].space === space.id && m.entries.some((e) => suits(agesOf(e), age))), `${space.id} is empty for ${id}`);
    }
  }
});

test('every answer has a verdict and a reason, and one is best', () => {
  for (const { entries } of live) {
    for (const { id, data } of entries) {
      assert.equal(data.options.filter((o: any) => o.call === 'best').length, 1, id);
      for (const option of data.options) assert.ok(option.call in calls && option.why.length >= 40, id);
    }
  }
});

test('modules that follow the RSE guidance have a question for home', () => {
  for (const { key, set, module } of live) {
    const { strand } = categories[set][module];
    assert.equal(Boolean(talkFor(set, module)), Boolean(strand), key);
  }
});

test('everything that moved leads to something that is still here', () => {
  const keys = new Set(listed.map((m) => m.key));
  const ids = new Set(live.flatMap((m) => m.entries.map((e) => e.id)));
  for (const [from, to] of Object.entries<string>(movedModules)) {
    assert.ok(keys.has(to), `${from} -> ${to}`);
    assert.match(pathOfKey(from), /^\/spaces\/[a-z]+\/[a-z-]+\/[a-z-]+\/$/, from);
  }
  for (const [from, to] of Object.entries<string>(movedCourses)) assert.ok(spaces.some((s: any) => s.id === to), `${from} -> ${to}`);
  for (const [from, to] of Object.entries<string>(movedQuestions)) {
    assert.ok(ids.has(to), `${from} -> ${to}`);
    assert.ok(!ids.has(from), `${from} is still here, so it should not lead away`);
  }
});

test('every character is drawn, described, and centred on the eyes', () => {
  assert.ok(characters.some((c: any) => c.id === DEFAULT_CHARACTER));
  assert.equal(new Set(characters.map((c: any) => c.label)).size, characters.length);
  for (const { id } of characters) {
    const file = join(web, 'public/characters', `${id}.svg`);
    assert.ok(existsSync(file), id);
    assert.match(readFileSync(file, 'utf8'), /viewBox="0 0 200 200"/, id);
  }
  const [x, y, width, height] = PORTRAIT;
  assert.ok(Math.abs(x + width / 2 - EYES.x) < 0.1 && Math.abs(y + height / 2 - EYES.y) < 0.1);
});
