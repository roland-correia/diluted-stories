// A course's book page, as on the website (pages/courses/[set]/index.astro and
// scripts/book.ts): the large cover, progress, what the course covers, its modules
// with an illustration each, the character it unlocks, the charities connected to it,
// its key principles and where to get help. The button at the foot opens the reader
// where the learner left off.

import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { AgeLabel, useCourseStates } from '../components/books';
import { Portrait } from '../components/Character';
import { CourseGames } from '../components/GameCards';
import { Cover, coverCorners } from '../components/Cover';
import { Scene } from '../components/Scene';
import { Disclosure, Footer, HelpList, openLink, RoundButton, Ticks, useOpenSettings, WEBSITE } from '../components/shell';
import { Ring } from '../components/art';
import { catalogue } from '../content';
import { updateMe, useRecord } from '../learner';
import { courseFile, useLibrary } from '../library';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, Card, COLUMN, Notice, Screen, T, useRoom } from '../ui';
import { useSpaces } from './Spaces';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function Course({ id }: { id: string }) {
  const t = useTheme();
  const room = useRoom();
  const nav = useNav();
  const { profile } = useSession();
  const library = useLibrary();
  const { shows } = useSpaces();
  const record = useRecord();
  const states = useCourseStates();
  const openSettings = useOpenSettings();
  const { width } = useWindowDimensions();
  const entry = library.byId(id);
  const file = useMemo(() => courseFile(id), [id]);

  // The cover swings in, as on the website.
  const swing = useRef(new Animated.Value(t.reduced ? 1 : 0)).current;
  useEffect(() => {
    if (!t.reduced) Animated.timing(swing, { toValue: 1, duration: 900, easing: Easing.bezier(0.22, 1, 0.36, 1), useNativeDriver: true }).start();
  }, [swing, t.reduced]);

  if (!entry) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row' }}>
          <RoundButton label="Back" icon="back" onPress={nav.back} />
        </View>
        {library.status === 'loading' ? <Notice>Loading the course…</Notice> : <Notice role="alert">This course isn't available to you.</Notice>}
      </Screen>
    );
  }

  const { course, modules } = entry;
  const state = states.get(id) ?? { id, answered: 0, total: entry.ids.length, good: 0, complete: false };
  const percent = state.total ? Math.round((state.answered / state.total) * 100) : 0;
  const saved = record.me.saved.includes(id);
  const hasStrands = modules.some((m) => m.strand);
  const minutes = Math.max(5, Math.round((entry.ids.length * 1.5) / 5) * 5);
  const unlock = course.unlock;
  const coverWidth = Math.min(width * 0.52, t.rem * 13.5);
  const preview = profile?.mode === 'staff';

  const cta = state.answered === 0 ? 'Start the course' : !state.complete ? 'Continue' : 'See your results';
  const start = () => {
    updateMe((me) => ({ ...me, lastCourse: id }));
    nav.push({ name: 'reader', id, step: state.complete ? 'done' : undefined });
  };

  return (
    <Screen
      padded={false}
      footer={<Button label={cta} onPress={start} />}
    >
      <View style={{ paddingHorizontal: t.rem * 1.15, gap: t.rem * 1.5, paddingBottom: t.rem }}>
        {/* The hero: the cover on a glow of its own colour, faded out before the sides (the website's .book-hero). */}
        <View style={{ alignItems: 'center', gap: t.rem, marginHorizontal: -t.rem * 1.15, paddingHorizontal: t.rem * 1.15, paddingTop: t.rem, paddingBottom: t.rem * 1.6 }}>
          <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
<Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <RadialGradient id="glow" cx="50%" cy="30%" rx="66%" ry="70%">
                <Stop offset="0" stopColor={course.cover.from} stopOpacity={0.55} />
                <Stop offset="0.75" stopColor={course.cover.from} stopOpacity={0} />
              </RadialGradient>
              {/* The screen starts below the status bar, so the glow fades in from there rather than starting on a line. */}
              <LinearGradient id="top" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={t.ground} stopOpacity={1} />
                <Stop offset="0.12" stopColor={t.ground} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#glow)" />
            <Rect width="100%" height="100%" fill="url(#top)" />
          </Svg>
</View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: COLUMN }}>
            <RoundButton label={nav.canGoBack ? 'Back' : 'Back to home'} icon="back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }))} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {preview ? null : (
                <RoundButton
                  label={saved ? 'Saved to your profile. Remove it' : 'Save this course to your profile'}
                  icon="bookmark"
                  pressed={saved}
                  onPress={() => updateMe((me) => ({ ...me, saved: me.saved.includes(id) ? me.saved.filter((s) => s !== id) : [id, ...me.saved] }))}
                />
              )}
              <RoundButton label="Settings" text="Aa" onPress={openSettings} />
            </View>
          </View>
          <Animated.View
            style={{
              width: coverWidth,
              opacity: swing,
              shadowColor: '#000',
              ...coverCorners(coverWidth),
              shadowOpacity: 0.55,
              shadowRadius: 25,
              shadowOffset: { width: 0, height: 26 },
              elevation: 10,
              transform: [
                { perspective: 900 },
                { rotateY: swing.interpolate({ inputRange: [0, 1], outputRange: ['-28deg', '0deg'] }) },
                { translateY: swing.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) },
                { scale: swing.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) },
              ],
            }}
          >
            <Cover course={course} width={coverWidth} />
          </Animated.View>
          <View
            accessible
            accessibilityLabel={state.answered === 0 ? plural(state.total, 'question') : state.complete ? 'Finished' : `${percent}% done`}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', gap: 10, minWidth: t.rem * 8, paddingVertical: 5, paddingLeft: 6, paddingRight: 7, borderRadius: 999, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}
          >
            <Ring value={percent / 100} size={t.rem * 1.3} width={3.5} />
            <T size="sm" w={700} align="center" style={{ flexShrink: 0, paddingRight: 10 }}>
              {state.answered === 0 ? plural(state.total, 'question') : state.complete ? 'Finished' : `${percent}% done`}
            </T>
          </View>
          <T size="xl" w={700} lh={1.2} align="center" header fit={room}>
            {course.name}
          </T>
          <AgeLabel age={course.minAge} center />
          <T color={t.muted} align="center">
            {course.tagline}
          </T>
          <T size="sm" align="center" color={t.muted}>
            <T size="sm" w={700}>
              Good Call
            </T>{' '}
            · {plural(modules.length, 'module')} · about {minutes}{'\u00a0'}min
          </T>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${catalogue.categories[course.category].name}: see every course on this topic`}
            onPress={() => nav.reset({ name: 'tabs', tab: 'explore', category: course.category })}
            style={{ minHeight: 36, justifyContent: 'center', paddingHorizontal: 15, borderRadius: 8, backgroundColor: t.goldSoft }}
          >
            <T size="xs" w={700} color={t.gold}>
              {catalogue.categories[course.category].name}
            </T>
          </Pressable>
        </View>

        {preview ? <Notice>You're previewing this course. Your answers here aren't saved.</Notice> : null}

        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            About
          </T>
          <T reading>{course.introYounger && library.age < course.introYounger.below ? course.introYounger.text : course.intro}</T>
          {course.note ? <Notice>{course.note}</Notice> : null}
        </View>

        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            Modules
          </T>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginHorizontal: -t.rem * 1.15 }}
            contentContainerStyle={{ gap: t.rem * 0.75, paddingHorizontal: t.rem * 1.15, paddingTop: 3, paddingBottom: 10 }}
          >
            {modules.map((m) => {
              const done = m.ids.filter((q) => record.progress[q]).length;
              const finished = done === m.ids.length;
              const status = !m.open ? 'Not released yet' : done === 0 ? plural(m.ids.length, 'question') : finished ? 'Finished' : `${done} of ${m.ids.length} done`;
              const full = file?.modules.find((x) => x.id === m.id);
              return (
                <Pressable
                  key={m.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${m.name}. ${m.name !== course.name ? `${m.blurb}. ` : ''}${m.strand ? `${catalogue.strands[m.strand].short}. ` : ''}${status}`}
                  accessibilityState={{ disabled: !m.open }}
                  disabled={!m.open}
                  onPress={() => {
                    updateMe((me) => ({ ...me, lastCourse: id }));
                    nav.push({ name: 'reader', id, step: `intro-${m.id}` });
                  }}
                  style={({ pressed }) => ({
                    width: t.rem * 10.5,
                    borderRadius: 16,
                    overflow: 'hidden',
                    backgroundColor: t.surface,
                    borderWidth: 1,
                    borderColor: pressed ? t.accent : finished ? t.best.line : t.line,
                    opacity: m.open ? 1 : 0.6,
                    transform: [{ translateY: pressed && !t.reduced ? -3 : 0 }],
                  })}
                >
                  <View style={{ borderRadius: 0, overflow: 'hidden' }}>
                    <Scene art={full ? file?.scenes[full.scene] : undefined} cast={record.me.character.cast} size="thumb" flat />
                  </View>
                  <View style={{ gap: 4, paddingHorizontal: 13, paddingTop: 11, paddingBottom: 13 }}>
                    <T size="sm" w={700} lh={1.3} fit={t.rem * 10.5 - 28}>
                      {m.name}
                    </T>
                    {m.name !== course.name ? (
                      <T size="xs" lh={1.45} color={t.muted}>
                        {m.blurb}
                      </T>
                    ) : null}
                    {m.strand ? (
                      <View
                        style={{
                          alignSelf: 'flex-start',
                          paddingVertical: 2,
                          paddingHorizontal: 9,
                          borderRadius: 999,
                          borderWidth: 1,
                          borderColor: m.strand === 'sex' ? t.okay.line : t.line,
                          backgroundColor: m.strand === 'sex' ? t.okay.bg : 'transparent',
                        }}
                      >
                        <T size="xs" w={700} lh={1.2} color={m.strand === 'sex' ? t.okay.ink : t.muted}>
                          {catalogue.strands[m.strand].short}
                        </T>
                      </View>
                    ) : null}
                    <T size="xs" color={t.muted}>
                      {status}
                    </T>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
          {hasStrands ? (
            <T size="sm" color={t.muted}>
              Each module is marked as relationships or sex education, as the government's RSE guidance defines them. The school decides; these labels are our suggestion.{' '}
              <T size="sm" color={t.accent} w={600} link style={{ textDecorationLine: 'underline' }} onPress={() => openLink(`${WEBSITE}/parents/`)}>
                Parents
              </T>
            </T>
          ) : null}
        </View>

        {unlock && catalogue.cast[unlock.id] ? (
          <Card>
            <T size="lg" w={700} lh={1.3} header>
              Unlocks
            </T>
            <View style={{ flexDirection: 'row', gap: t.rem, alignItems: 'center' }}>
              <Portrait character={{ ...record.me.character, cast: unlock.id }} size={t.rem * 4.5} />
              <T reading style={{ flex: 1 }}>
                <T w={700}>{unlock.name}</T> to play as, plus 50 bonus points.{' '}
                {state.complete ? 'Unlocked. Choose them from your profile.' : `${plural(state.total - state.answered, 'question')} to go.`}
              </T>
            </View>
          </Card>
        ) : null}

        {shows('games') ? <CourseGames course={course.id} /> : null}

        {course.charities.length ? (
          <Card>
            <T size="lg" w={700} lh={1.3} header>
              Charities
            </T>
            <T reading>
              You collect points as you learn. We are working on turning points into real donations to charities like these. That is not switched on yet, so for now your points simply add up.
            </T>
            <View style={{ gap: 10 }}>
              {course.charities.map((charity) => (
                <View key={charity.name} style={{ gap: 3, paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem * 0.9, borderRadius: 16, backgroundColor: t.ground, borderWidth: 1, borderColor: t.line }}>
                  <T w={700}>{charity.name}</T>
                  <T size="sm" color={t.muted}>
                    {charity.why}
                  </T>
                  <Pressable accessibilityRole="link" accessibilityLabel={`Visit ${charity.name}, opens in your browser`} onPress={() => openLink(charity.url)} style={{ minHeight: 36, justifyContent: 'center', alignSelf: 'flex-start' }}>
                    <T size="sm" w={600} color={t.accent} style={{ textDecorationLine: 'underline' }}>
                      Visit {charity.name}
                    </T>
                  </Pressable>
                </View>
              ))}
            </View>
            <T size="sm" color={t.muted}>
              These charities are not partners of Good Call and do not endorse it.
            </T>
          </Card>
        ) : null}

        <Disclosure summary="Principles">
          <Ticks items={course.rules} />
        </Disclosure>
        {course.help ? <HelpList help={course.help} /> : null}
        <Footer />
      </View>
    </Screen>
  );
}

