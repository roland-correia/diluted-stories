// Seasons, as on the website (pages/seasons/ and scripts/seasons.ts): a course one
// module a week, over six weeks, with a finale at the end: a recap, a short key-word
// check and a certificate to keep. Kept on this device.

import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { Cover } from '../components/Cover';
import { LibraryNotice } from '../components/LibraryNotice';
import { Icon } from '../components/art';
import { Footer, RoundButton } from '../components/shell';
import { catalogue } from '../content';
import { saveText } from '../files';
import { updateSeasons, useRecord, type SeasonState } from '../learner';
import { courseFile, useLibrary } from '../library';
import { useNav } from '../nav';
import { mix, useTheme } from '../theme';
import { Button, Notice, Screen, T, TextButton } from '../ui';
import { DAYS_BETWEEN_EPISODES, dayKey, seededShuffle } from '../website';

const fromKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (key: string, days: number) => {
  const date = fromKey(key);
  date.setDate(date.getDate() + days);
  return dayKey(date);
};
const longDate = (key: string) => fromKey(key).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

function Back({ label }: { label: string }) {
  const nav = useNav();
  return (
    <View style={{ flexDirection: 'row' }}>
      <RoundButton label={label} icon="back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }))} />
    </View>
  );
}

export function Seasons() {
  const t = useTheme();
  const nav = useNav();
  const library = useLibrary();
  const available = catalogue.seasons.filter((s) => library.byId(s.set));
  return (
    <Screen>
      <Back label="Back" />
      <T size="2xl" w={800} lh={1.12} header style={{ letterSpacing: -0.5 }}>
        Seasons
      </T>
      <T size="md" lh={1.5} reading>
        One module a week, for six weeks, like a series. Each week takes about ten minutes. At the end there is a finale: a recap, a quick check of the key words and a certificate to keep.
      </T>
      {available.map((season) => {
        const course = library.byId(season.set)!.course;
        return (
          <Pressable
            key={season.id}
            accessibilityRole="button"
            accessibilityLabel={`${season.name}. ${course.name}. ${season.blurb}`}
            onPress={() => nav.push({ name: 'season', id: season.id })}
            style={({ pressed }) => ({ flexDirection: 'row', gap: t.rem * 0.9, alignItems: 'flex-start', padding: t.rem * 0.9, borderRadius: 18, borderWidth: 2, borderColor: pressed ? t.accent : t.line })}
          >
            <Cover course={course} width={t.rem * 4.5} />
            <View style={{ flex: 1, gap: 4 }}>
              <T w={700}>{season.name}</T>
              <T size="sm" color={t.muted}>
                {course.name}
              </T>
              <T size="sm">{season.blurb}</T>
            </View>
          </Pressable>
        );
      })}
      <LibraryNotice />
      {available.length === 0 && library.status === 'ready' ? <Notice>No seasons are open to you yet.</Notice> : null}
      <Footer />
    </Screen>
  );
}

export function Season({ id }: { id: string }) {
  const t = useTheme();
  const nav = useNav();
  const library = useLibrary();
  const record = useRecord();
  const season = catalogue.seasons.find((s) => s.id === id);
  const entry = season ? library.byId(season.set) : undefined;
  const file = season ? courseFile(season.set) : undefined;

  // Only episodes this learner can open.
  const episodes = useMemo(() => {
    if (!season || !entry || !file) return [];
    return season.episodes
      .map((eid) => ({ visible: entry.modules.find((m) => m.id === eid && m.open), full: file.modules.find((m) => m.id === eid) }))
      .filter((e) => e.visible && e.full)
      .map(({ full }) => full!);
  }, [season, entry, file]);

  // The finale's key-word check: one word from each of five episodes, with two other meanings, in a fixed shuffle.
  const check = useMemo(() => {
    if (!season) return [];
    const allWords = episodes.flatMap((e) => e.words);
    return seededShuffle(episodes, `${season.id}:check`)
      .slice(0, 5)
      .filter((e) => e.words.length)
      .map((e, i) => {
        const word = e.words[i % e.words.length];
        const others = seededShuffle(
          allWords.filter((w) => w.term !== word.term && w.meaning !== word.meaning),
          `${season.id}:${word.term}`,
        ).slice(0, 2);
        const choices = seededShuffle([{ text: word.meaning, right: true }, ...others.map((w) => ({ text: w.meaning, right: false }))], `${season.id}:${word.term}:order`);
        return { term: word.term, meaning: word.meaning, choices };
      });
  }, [season, episodes]);

  const [picks, setPicks] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [needAll, setNeedAll] = useState(false);

  // Once every episode is done, the day is kept for the certificate.
  const everyDone = episodes.length > 0 && episodes.every((e) => e.ids.every((q) => record.progress[q]));
  const current = record.seasons[id];
  useEffect(() => {
    if (!everyDone || current?.done) return;
    const today = dayKey();
    updateSeasons((all) => ({ ...all, [id]: { start: current?.start ?? today, early: current?.early ?? [], done: today } }));
  }, [everyDone, current, id]);

  if (!season || !entry || !file) {
    return (
      <Screen>
        <Back label="Back" />
        <Notice role="alert">This season isn't available to you.</Notice>
      </Screen>
    );
  }

  const course = entry.course;
  const state: SeasonState | undefined = record.seasons[id];
  const today = dayKey();
  const isDone = (ids: string[]) => ids.every((q) => record.progress[q]);
  const allDone = episodes.length > 0 && episodes.every((e) => isDone(e.ids));
  const save = (next: SeasonState | undefined) =>
    updateSeasons((all) => {
      const copy = { ...all };
      if (next) copy[id] = next;
      else delete copy[id];
      return copy;
    });

  let next: string | undefined;
  const stops = episodes.map((e, i) => {
    const done = isDone(e.ids);
    const opensOn = state ? addDays(state.start, i * DAYS_BETWEEN_EPISODES) : undefined;
    const open = done || !state || state.early.includes(e.id) || (opensOn !== undefined && opensOn <= today);
    let when = '';
    if (state) {
      if (done) when = 'Done';
      else if (open) when = 'Open now';
      else {
        when = `Opens ${longDate(opensOn!)}`;
        next ??= opensOn;
      }
    }
    return { e, done, open, when };
  });

  // The day it was finished is kept, so the certificate's date stays the same.
  const finished = allDone ? (state?.done ?? today) : undefined;

  const statusText = allDone
    ? 'Season complete. Your finale is below.'
    : !state
      ? 'One module a week. Start this week, and the next one opens in seven days.'
      : next
        ? `Next episode: ${longDate(next)}.`
        : 'Every episode is open. Finish them for the finale.';
  const name = record.me.character.name.trim();
  const finishedText = finished ? fromKey(finished).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const right = check.filter((q, i) => q.choices[picks[i]]?.right).length;

  const keep = async () => {
    if (Platform.OS === 'web') {
      (globalThis as any).print?.();
      return;
    }
    await saveText(
      `good-call-${season.id}-certificate.txt`,
      [`Good Call`, `Season complete`, name || 'Well done', `finished ${season.name}, a season of ${course.name}.`, finishedText, '', 'For you to keep. It stays on this device, and is not a qualification.'].join('\n'),
    );
  };

  return (
    <Screen>
      <Back label="All seasons" />
      <View style={{ flexDirection: 'row', gap: t.rem, alignItems: 'flex-start' }}>
        <Cover course={course} width={t.rem * 4.5} />
        <View style={{ flex: 1, gap: 5 }}>
          <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
            A season of {course.name}
          </T>
          <T size="xl" w={800} lh={1.15} header>
            {season.name}
          </T>
          <T reading>{season.blurb}</T>
        </View>
      </View>
      <Notice>{statusText}</Notice>
      {!state && !allDone ? <Button label="Start this week" onPress={() => save({ start: dayKey(), early: [] })} /> : null}

      <View accessibilityLabel="Episodes" style={{ gap: 0 }}>
        {stops.map(({ e, done, open, when }, i) => (
          <View key={e.id} style={{ flexDirection: 'row', gap: 14 }}>
            <View style={{ alignItems: 'center', width: 24 }}>
              <View
                style={{
                  width: 22,
                  height: 22,
                  marginTop: 4,
                  borderRadius: 11,
                  borderWidth: 3,
                  borderColor: done ? t.gold : open ? t.accent : t.line,
                  backgroundColor: done ? t.gold : t.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                {done ? <Icon name="check" size={12} color="#fff" width={3.2} /> : !open ? <Icon name="lock" size={11} color={t.muted} width={2.4} /> : null}
              </View>
              {i < stops.length - 1 ? <View style={{ flex: 1, width: 3, backgroundColor: done ? t.gold : t.line, marginVertical: 2 }} /> : null}
            </View>
            <View style={{ flex: 1, gap: 3, paddingBottom: t.rem * 1.2, opacity: open ? 1 : 0.7 }}>
              <Pressable
                accessibilityRole="link"
                accessibilityState={{ disabled: !open }}
                accessibilityLabel={`${e.name}. ${when}`}
                disabled={!open}
                onPress={() => nav.push({ name: 'reader', id: course.id, step: `intro-${e.id}` })}
                style={{ minHeight: 32, justifyContent: 'center', alignSelf: 'flex-start' }}
              >
                <T w={700} color={open ? t.accent : t.ink} style={open ? { textDecorationLine: 'underline' } : undefined}>
                  {e.name}
                </T>
              </Pressable>
              <T size="sm" color={t.muted}>
                {e.blurb}
              </T>
              {when ? (
                <T size="sm" w={700} color={done ? t.gold : t.ink}>
                  {when}
                </T>
              ) : null}
              {!open && state ? <TextButton label="Open it early" onPress={() => !state.early.includes(e.id) && save({ ...state, early: [...state.early, e.id] })} /> : null}
            </View>
          </View>
        ))}
      </View>

      {allDone ? (
        <View style={{ gap: t.rem }}>
          <T size="xl" w={800} lh={1.15} header>
            Finale
          </T>
          <T reading>You've finished every episode. Here's what the season was about.</T>
          <View style={{ gap: 10 }}>
            {episodes
              .filter((e) => e.learned[0])
              .map((e) => (
                <View key={e.id} style={{ gap: 4, paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem * 0.95, borderRadius: 16, borderWidth: 2, borderColor: t.line, backgroundColor: t.ground }}>
                  <T size="xs" w={700} color={t.muted}>
                    From{' '}
                    <T size="xs" w={800} color={t.accent}>
                      {e.name}
                    </T>
                  </T>
                  <T w={600} lh={1.4}>
                    {e.learned[0].text}
                  </T>
                </View>
              ))}
          </View>
          <T size="md" w={700} header>
            Key-word check
          </T>
          <T size="sm" color={t.muted}>
            Five words from the season. Only you see how it went.
          </T>
          {check.map((q, qi) => (
            <View key={q.term} style={{ gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel={`What does ${q.term} mean?`}>
              <T w={600}>
                What does <T w={800}>{q.term}</T> mean?
              </T>
              {q.choices.map((c, ci) => {
                const on = picks[qi] === ci;
                return (
                  <Pressable
                    key={c.text}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: on }}
                    aria-checked={on}
                    onPress={() => setPicks({ ...picks, [qi]: ci })}
                    style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, borderWidth: 2, borderColor: on ? t.accent : t.line, backgroundColor: on ? t.accentSoft : t.surface }}
                  >
                    <View style={{ width: 20, height: 20, marginTop: 2, borderRadius: 10, borderWidth: 2, borderColor: on ? t.accent : t.muted, alignItems: 'center', justifyContent: 'center' }}>
                      {on ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: t.accent }} /> : null}
                    </View>
                    <T lh={1.4} style={{ flex: 1 }}>
                      {c.text}
                    </T>
                  </Pressable>
                );
              })}
              {checked ? (
                <T size="sm" color={t.muted}>
                  {q.term}: {q.meaning}
                </T>
              ) : null}
            </View>
          ))}
          {needAll && !checked ? (
            <T w={700} color={t.accent}>
              Choose a meaning for each word.
            </T>
          ) : null}
          <Button
            label="Check my answers"
            onPress={() => {
              if (Object.keys(picks).length < check.length) return setNeedAll(true);
              setChecked(true);
            }}
          />
          {checked ? (
            <T w={700} color={t.accent}>
              {right === check.length ? `All ${right} right. Good call.` : `${right} of ${check.length} right. The meanings are under each word.`}
            </T>
          ) : null}
          <View style={{ alignItems: 'center', gap: 8, paddingVertical: t.rem * 1.6, paddingHorizontal: t.rem * 1.2, borderRadius: 22, borderWidth: 3, borderColor: mix(t.gold, 60, t.line), backgroundColor: t.surface }}>
            <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
              Good Call
            </T>
            <T size="xl" w={800} align="center">
              Season complete
            </T>
            <T size="lg" w={700} align="center" color={t.gold}>
              {name || 'Well done'}
            </T>
            <T align="center">
              finished <T w={700}>{season.name}</T>, a season of {course.name}.
            </T>
            <T size="sm" color={t.muted}>
              {finishedText}
            </T>
            <T size="sm" color={t.muted} align="center">
              For you to keep. It stays on this device, and is not a qualification.
            </T>
          </View>
          <Button kind="secondary" label={Platform.OS === 'web' ? 'Print or save it' : 'Save or share it'} onPress={keep} />
        </View>
      ) : null}
      {state ? <TextButton label="Stop following this season" onPress={() => save(undefined)} align="center" /> : null}
      <Footer />
    </Screen>
  );
}
