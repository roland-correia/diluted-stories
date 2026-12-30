// Home, as on the website: a greeting by name with the learner's character, today's
// goal, "Did you try it?" for a habit they planned, the course to continue, the
// spaces, the shelves of books, seasons and a way to search everything.

import { useEffect, useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { Book, describe, greeting, ModuleBar, nextModule, percentOf, useCourseStates } from '../components/books';
import { Portrait } from '../components/Character';
import { Cover } from '../components/Cover';
import { Footer } from '../components/shell';
import { Icon, Ring } from '../components/art';
import { catalogue } from '../content';
import { client } from '../api';
import { dueCheckIn, updateMe, useRecord, type Plan } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { SpaceRow, useSpaces } from './Spaces';
import { useSession } from '../session';
import { mix, useTheme } from '../theme';
import { Button, Kicker, Notice, T, TextButton } from '../ui';
import { DAILY_GOAL, dayKey, POINTS } from '../website';

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function Home() {
  const t = useTheme();
  const nav = useNav();
  const { profile, coach } = useSession();
  const library = useLibrary();
  const record = useRecord();
  const { shows } = useSpaces();
  const states = useCourseStates();
  const { width } = useWindowDimensions();
  const [waiting, setWaiting] = useState(0);

  // A pupil's answers saved offline, waiting to be sent.
  useEffect(() => {
    if (profile?.mode !== 'pupil') return;
    let live = true;
    const check = () =>
      client
        .pending()
        .then((p) => live && setWaiting(p.length))
        .catch(() => undefined);
    check();
    const timer = setInterval(check, 10000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [profile?.mode, record.progress]);

  const name = record.me.character.name.trim();
  const today = record.stats.counts[dayKey()] ?? 0;
  const met = today >= DAILY_GOAL;

  // Continue learning: the course read most recently, if it is unfinished; otherwise any started and unfinished.
  const unfinished = (id?: string) => {
    const s = id ? states.get(id) : undefined;
    return s && s.answered > 0 && !s.complete ? s : undefined;
  };
  const pick = unfinished(record.me.lastCourse) ?? [...states.values()].find((s) => s.answered > 0 && !s.complete);
  const continuing = pick ? library.byId(pick.id) : undefined;
  const next = continuing ? nextModule(continuing, record.progress) : undefined;

  const shelves = catalogue.shelves
    .map((shelf) => ({
      ...shelf,
      books: catalogue.courses.filter((c) => c.group === shelf.id && library.shows(c)),
    }))
    // A shelf with nothing this learner can open (only books coming later) isn't shown.
    .filter((shelf) => shelf.books.some((c) => c.live));
  const seasons = catalogue.seasons.filter((s) => library.byId(s.set));
  const avatar = width <= 352 ? t.rem * 4.75 : t.rem * 5.75;

  return (
    <>
      {profile?.mode === 'staff' ? (
        <View style={{ gap: 10 }}>
          <Notice>A preview of every course your school shows, as pupils see it. Your answers here aren't saved.</Notice>
          <Button kind="secondary" label="Back to classes" onPress={() => nav.reset({ name: 'staff-home' })} />
        </View>
      ) : null}
      {waiting > 0 ? <Notice>Some answers are saved on this device. They'll be sent when you're back online.</Notice> : null}
      {library.status === 'offline' && library.courses.length === 0 ? (
        <View style={{ gap: 10 }}>
          <Notice role="alert">You're offline. Connect to load your courses.</Notice>
          <Button kind="secondary" label="Try again" onPress={library.reload} />
        </View>
      ) : null}
      {library.status === 'error' ? (
        <View style={{ gap: 10 }}>
          <Notice role="alert">Couldn't load your courses. Try again.</Notice>
          <Button kind="secondary" label="Try again" onPress={library.reload} />
        </View>
      ) : null}
      {library.missing > 0 ? <Notice>Your school has more courses for you. Update the app to see them.</Notice> : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.9 }}>
        <View
          style={{
            borderRadius: avatar,
            borderWidth: 3,
            borderColor: t.surface,
            shadowColor: '#000',
            shadowOpacity: 0.3,
            shadowRadius: 11,
            shadowOffset: { width: 0, height: 8 },
            elevation: 4,
          }}
        >
          <Portrait character={record.me.character} size={avatar} />
        </View>
        <View style={{ flex: 1, alignItems: 'flex-start', gap: t.rem * 0.4, minWidth: 0 }}>
          <T size={width <= 352 ? 'lg' : 'xl'} w={800} lh={1.12} header>
            {name ? `${greeting()}, ${name}` : greeting()}
          </T>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={met ? `Daily goal met: ${today} questions today` : `Today: ${today} of ${DAILY_GOAL} questions`}
            onPress={() => nav.reset({ name: 'tabs', tab: 'profile', focus: 'stats' })}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4, paddingLeft: 4, paddingRight: 13, borderRadius: 999, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, minHeight: 44 }}
          >
            <Ring value={today / DAILY_GOAL} size={t.rem * 1.75} color={met ? t.gold : t.accent} />
            <T size="sm" w={700} lh={1.15} style={{ fontVariant: ['tabular-nums'] }}>
              {met ? `${today} done` : `${today} of ${DAILY_GOAL}`}{' '}
              <T size="sm" w={600} color={t.muted} lh={1.15}>
                today
              </T>
            </T>
          </Pressable>
        </View>
      </View>

      <CheckIn />

      {continuing && pick ? (
        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.2} header>
            Continue learning
          </T>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Continue ${continuing.course.name}. ${describe(pick)}.${next ? ` Next: ${next.name}.` : ''}`}
            onPress={() => nav.push({ name: 'reader', id: continuing.course.id })}
            style={({ pressed }) => ({
              flexDirection: 'row',
              gap: t.rem,
              alignItems: 'center',
              padding: t.rem * 0.9,
              borderRadius: 20,
              backgroundColor: t.surface,
              borderWidth: 1,
              borderColor: pressed ? t.accent : t.line,
            })}
          >
            <Cover course={continuing.course} width={t.rem * 5.2} />
            <View style={{ flex: 1, gap: 2 }}>
              <T w={700} lh={1.3}>
                {continuing.course.name}
              </T>
              <T size="sm" color={t.muted}>
                {next ? `Next: ${next.name}` : describe(pick)}
              </T>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 }}>
                <ModuleBar course={continuing} progress={record.progress} wide={next?.id} />
                <T size="xs" w={700} color={t.accent}>
                  {percentOf(pick)}%
                </T>
              </View>
            </View>
          </Pressable>
        </View>
      ) : null}

      {coach ? <Button kind="secondary" label="Ask the coach" hint="An AI that answers questions about the course" onPress={() => nav.push({ name: 'coach' })} /> : null}

      <SpaceRow />

      {shelves.map((shelf) => (
        <View key={shelf.id} style={{ gap: t.rem * 0.8 }}>
          <T size="lg" w={700} lh={1.2} header>
            {shelf.name}
          </T>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginHorizontal: -t.rem * 1.15 }}
            contentContainerStyle={{ gap: t.rem * 0.9, paddingHorizontal: t.rem * 1.15, paddingTop: 7, paddingBottom: 14 }}
            accessibilityLabel={shelf.name}
          >
            {shelf.books.map((course) => (
              <Book key={course.id} course={course} state={states.get(course.id)} onOpen={course.live ? () => nav.push({ name: 'course', id: course.id }) : undefined} />
            ))}
          </ScrollView>
        </View>
      ))}

      {seasons.length && shows('seasons') ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Try a season. One module a week for six weeks, with a finale at the end."
          onPress={() => (seasons.length === 1 ? nav.push({ name: 'season', id: seasons[0].id }) : nav.push({ name: 'seasons' }))}
          style={({ pressed }) => ({ flexDirection: 'row', gap: t.rem * 0.9, alignItems: 'flex-start', padding: t.rem * 0.9, borderRadius: 18, borderWidth: 2, borderColor: pressed ? t.accent : t.line })}
        >
          <View style={{ flex: 1, gap: 4 }}>
            <T w={700}>Try a season</T>
            <T size="sm" color={t.muted}>
              One module a week for six weeks, with a finale at the end.
            </T>
          </View>
          <Icon name="next" size={22} color={t.muted} />
        </Pressable>
      ) : null}

      <Button kind="secondary" label="Search every course" onPress={() => nav.reset({ name: 'tabs', tab: 'explore' })} />
      <Footer />
    </>
  );
}

/** "Did you try it?": a habit planned at the end of a module, asked about from the next day. */
function CheckIn() {
  const t = useTheme();
  const record = useRecord();
  const [answered, setAnswered] = useState<{ plan: Plan; thanks: string } | null>(null);
  const due = dueCheckIn(record.me.plans);
  const plan = answered?.plan ?? due;
  if (!plan) return null;

  function answer(status: 'done' | 'skipped' | 'later') {
    if (!plan) return;
    updateMe((me) => ({
      ...me,
      plans: me.plans.map((p) => (p.key === plan.key && p.made === plan.made && !p.status ? (status === 'later' ? { ...p, snoozed: dayKey() } : { ...p, status }) : p)),
    }));
    setAnswered({
      plan,
      thanks:
        status === 'done'
          ? `Brilliant. That's how a good call becomes a habit. +${POINTS.followThrough} points.`
          : status === 'later'
            ? "No problem. We'll ask again tomorrow. Missing a day doesn't undo a habit."
            : "Fair enough. Not every habit fits everyone. There's another at the end of every module.",
    });
  }

  return (
    <View style={{ gap: t.rem * 0.55, paddingVertical: t.rem * 1.05, paddingHorizontal: t.rem * 1.1, borderRadius: 22, backgroundColor: t.accentSoft, borderWidth: 2, borderColor: mix(t.accent, 35, t.ground) }}>
      <Kicker>Did you try it?</Kicker>
      <T size="lg" w={700} lh={1.25}>
        {plan.name}
      </T>
      <T size="sm" w={600} color={t.muted}>
        Your plan: {capital(plan.cue)}
      </T>
      {answered ? (
        <T w={700} accessibilityLabel={answered.thanks}>
          {answered.thanks}
        </T>
      ) : (
        <View style={{ gap: 8, marginTop: 4 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label="I did it" onPress={() => answer('done')} style={{ flexGrow: 1, flexBasis: t.rem * 8 }} />
            <Button label="Not yet" kind="secondary" onPress={() => answer('later')} style={{ flexGrow: 1, flexBasis: t.rem * 8 }} />
          </View>
          <TextButton label="Not for me" onPress={() => answer('skipped')} />
        </View>
      )}
    </View>
  );
}
