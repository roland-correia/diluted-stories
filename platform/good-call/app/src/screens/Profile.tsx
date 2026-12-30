// Profile, as on the website (pages/profile/index.astro and scripts/profile.ts,
// stage.ts): the learner's character on its stage, their stats, courses in progress,
// the habits they planned, achievements, and settings.

import { columnsIn } from '../../../client/src/text-scale';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Animated, Easing, Pressable, View, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import { Book, useCourseStates, useFacts } from '../components/books';
import { backgroundColour, Character, type CharacterHandle, type Move } from '../components/Character';
import { Icon } from '../components/art';
import { Footer, Sheet, useOpenSettings } from '../components/shell';
import { catalogue } from '../content';
import { client, clearProfile, saveProfile } from '../api';
import { eraseRecord, unlockedAchievements, useRecord } from '../learner';
import { freeBands, useLibrary } from '../library';
import { useNav } from '../nav';
import { useSession } from '../session';
import { mix, useTheme } from '../theme';
import { Button, Choice, COLUMN, T } from '../ui';
import { achievements, formatDuration, POINTS } from '../website';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function Profile({ focus, scroll }: { focus?: 'stats' | 'points' | 'settings'; scroll: RefObject<ScrollViewInstance | null> }) {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
  const { profile } = session;
  const record = useRecord();
  const facts = useFacts();
  const states = useCourseStates();
  const library = useLibrary();
  const openSettings = useOpenSettings();
  const { width } = useWindowDimensions();
  const [wipeOpen, setWipeOpen] = useState(false);
  const places = useRef<Record<string, number>>({});
  const name = record.me.character.name.trim();

  // Opened from the streak or points chip: scroll to the stats.
  const scrolled = useRef(false);
  const place = (key: string) => (e: { nativeEvent: { layout: { y: number } } }) => {
    places.current[key] = e.nativeEvent.layout.y;
    if (!scrolled.current && focus && (focus === key || (focus === 'points' && key === 'stats'))) {
      scrolled.current = true;
      setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, e.nativeEvent.layout.y - 8), animated: !t.reduced }), 50);
    }
  };

  const inProgress = library.courses.filter((c) => {
    const s = states.get(c.course.id);
    return s && s.answered > 0 && !s.complete;
  });
  const plans = [...record.me.plans].reverse();
  const unlocked = unlockedAchievements(facts);
  const rewards = t.settings.rewards === 'show';
  // Earned ones and the next four to go for; the rest are a tap away, as on the website.
  const [every, setEvery] = useState(false);
  const locked = achievements.filter((a) => !unlocked.has(a.id));
  const listed = every ? achievements : achievements.filter((a) => unlocked.has(a.id) || locked.indexOf(a) < 4);
  const inner = Math.min(width, COLUMN + t.rem * 2.3) - t.rem * 2.3;
  const badgeWidth = columnsIn(inner, t.rem * 0.7, t.rem * 8.6, t.scale).width;
  const bookWidth = columnsIn(inner, t.rem * 0.9, t.rem * 6.8, t.scale).width;
  const statWidth = t.scale > 1.3 ? inner : (inner - t.rem * 0.7) / 2;

  async function wipe() {
    setWipeOpen(false);
    await eraseRecord('free');
    await client.signOut().catch(() => undefined);
    await clearProfile();
    await session.signedOut();
  }

  return (
    <>
      <View style={{ alignItems: 'center', gap: t.rem * 0.6 }}>
        <Stage />
        <T size="xl" w={700} lh={1.2} align="center" header>
          {name || 'Your profile'}
        </T>
        <Button kind="secondary" label={record.me.customised ? 'Edit your character' : 'Choose your character'} onPress={() => nav.push({ name: 'character' })} style={{ alignSelf: 'center' }} />
      </View>

      <View style={{ gap: 12 }} onLayout={place('stats')}>
        <T size="lg" w={700} lh={1.3} header>
          Your learning
        </T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.7 }}>
          <Stat
            width={inner}
            icon="clock"
            tone={t.accent}
            value={formatDuration(facts.seconds)}
            label="Total time spent learning"
            info={{
              title: 'Total time',
              lines: ['Time counts while Good Call is on screen and you are using it.', 'If you leave it open without touching it for three minutes, the clock pauses until you come back.'],
            }}
          />
          {rewards ? (
          <>
          <Stat
            width={statWidth}
            icon="flame"
            tone={t.blue}
            value={plural(facts.streak, 'day')}
            label={facts.bestStreak > facts.streak ? `Day streak. Best: ${plural(facts.bestStreak, 'day')}` : 'Day streak'}
            info={{
              title: 'Day streak',
              lines: ['A day joins your streak when you spend a minute learning or answer a question.', 'After a learning day, you have until the end of the next day to keep your streak going.'],
            }}
          />
          <Stat
            width={statWidth}
            icon="coin"
            tone={t.gold}
            value={String(facts.points)}
            label="Points collected"
            info={{
              title: 'Points',
              lines: [
                `You collect points as you learn: ${POINTS.best} for a good call, ${POINTS.okay} for one that could be better, ${POINTS.risky} for trying, ${POINTS.courseComplete} for finishing a course and ${POINTS.dailyMix} for finishing a daily mix of games.`,
                'We are working on turning points into real donations to charities connected to each course. That is not switched on yet, so for now your points simply add up.',
              ],
            }}
          />
          </>
          ) : null}
          <Stat
            width={statWidth}
            icon="check"
            tone={t.ink}
            value={String(facts.goodCalls)}
            label="Good calls made"
            info={{ title: 'Good calls', lines: ['A good call is the answer that respects everyone involved and solves the problem.', 'Only your first answer to each scenario counts, so this is your real judgement.'] }}
          />
          <Stat
            width={statWidth}
            icon="books"
            tone={t.ink}
            value={String(facts.coursesCompleted)}
            label="Courses finished"
            info={{
              title: 'Courses finished',
              lines: ['A course is finished when you have answered every question in it.', `Each one you finish adds ${POINTS.courseComplete} points and unlocks something new for your character.`],
            }}
          />
        </View>
      </View>

      {inProgress.length ? (
        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            In progress
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: t.rem * 0.9, rowGap: t.rem * 1.1 }}>
            {inProgress.map((c) => (
              <Book key={c.course.id} course={c.course} state={states.get(c.course.id)} width={bookWidth} onOpen={() => nav.push({ name: 'course', id: c.course.id })} />
            ))}
          </View>
        </View>
      ) : null}

      {plans.length ? (
        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            Your habits
          </T>
          <View style={{ gap: 8 }}>
            {plans.map((plan) => {
              const done = plan.status === 'done';
              const skipped = plan.status === 'skipped';
              const cue = plan.cue.charAt(0).toUpperCase() + plan.cue.slice(1);
              return (
                <View
                  key={`${plan.key}-${plan.made}-${plan.cue}`}
                  style={{ flexDirection: 'row', gap: 14, alignItems: 'center', paddingVertical: 13, paddingHorizontal: t.rem * 0.9, borderRadius: 16, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}
                >
                  <View
                    style={{
                      width: t.rem * 2,
                      height: t.rem * 2,
                      borderRadius: t.rem,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: done ? t.best.bg : skipped ? t.surface2 : t.accentSoft,
                    }}
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                  >
                    <T w={800} lh={1} color={done ? t.best.ink : skipped ? t.muted : t.accent}>
                      {done ? '✓' : skipped ? '–' : '…'}
                    </T>
                  </View>
                  <View style={{ flex: 1 }}>
                    <T w={700} lh={1.3}>
                      {plan.name}
                    </T>
                    <T size="sm" color={t.muted}>
                      {done ? `Tried it. +${POINTS.followThrough} points` : skipped ? 'Not for you' : `Planned: ${cue}`}
                    </T>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}

      {rewards ? (
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <T size="lg" w={700} lh={1.3} header>
            Achievements
          </T>
          <InfoTip
            label="About achievements"
            title="Achievements"
            lines={[
              'Achievements unlock as you learn: for answering, for good calls, for time spent, for streaks and for finishing courses.',
              'Some also unlock a new background for your character.',
            ]}
          />
        </View>
        <T size="sm" color={t.muted}>
          {unlocked.size} of {achievements.length} unlocked
        </T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.7 }}>
          {listed.map((a) => {
            const done = unlocked.has(a.id);
            return (
              <View
                key={a.id}
                accessible
                accessibilityLabel={`${a.name}. ${done ? a.praise : a.goal} ${done ? 'Unlocked.' : 'Locked.'}`}
                style={{
                  width: badgeWidth,
                  alignItems: 'center',
                  gap: 8,
                  paddingVertical: t.rem,
                  paddingHorizontal: t.rem * 0.7,
                  borderRadius: 18,
                  backgroundColor: t.surface,
                  borderWidth: 1,
                  borderColor: done ? mix(t.gold, 50, t.line) : t.line,
                }}
              >
                <BadgeIcon icon={a.icon} done={done} />
                <T size="sm" w={700} lh={1.25} align="center" color={done ? t.ink : t.muted}>
                  {a.name}
                </T>
                <T size="xs" lh={1.35} align="center" color={t.muted}>
                  {done ? a.praise : a.goal}
                </T>
              </View>
            );
          })}
        </View>
        {listed.length < achievements.length ? <Button kind="secondary" label="Show every achievement" onPress={() => setEvery(true)} /> : null}
      </View>
      ) : null}

      <View style={{ gap: 12 }} onLayout={place('settings')}>
        <T size="lg" w={700} lh={1.3} header>
          Settings
        </T>
        {profile?.mode === 'trial' ? (
          <View style={{ gap: 6 }}>
            <Choice
              label="Your age group"
              options={freeBands}
              value={profile.ageBand}
              onChange={(ageBand) => {
                if (ageBand === profile.ageBand) return;
                const next = { ...profile, ageBand };
                saveProfile(next).catch(() => undefined);
                session.setProfile(next);
              }}
            />
            <T size="sm" color={t.muted}>
              {`Showing ${library.courses.length} ${library.courses.length === 1 ? 'course' : 'courses'} written for your age group.`}
            </T>
          </View>
        ) : null}
        <Button kind="secondary" label="Reading settings" onPress={openSettings} />
        {profile?.mode === 'trial' ? (
          <>
            <Button kind="secondary" label="Join a class" hint="Uses the code from your teacher" onPress={() => nav.push({ name: 'join' })} />
            <Button kind="secondary" label="Delete all my Good Call data" onPress={() => setWipeOpen(true)} />
          </>
        ) : profile?.mode === 'staff' ? (
          <Button kind="secondary" label="Back to classes" onPress={() => nav.reset({ name: 'staff-home' })} />
        ) : (
          <Button kind="secondary" label="Your account and privacy" onPress={() => nav.push({ name: 'account' })} />
        )}
      </View>
      <Footer />

      <Sheet open={wipeOpen} onClose={() => setWipeOpen(false)} title="Delete all your Good Call data?">
        <T reading>
          Your name, age group, character, answers, saved courses, seasons, games, time, streak, points and settings are saved on this device only. Nothing is sent to Good Call or anyone else, and there is no account.
        </T>
        <T reading>Deleting removes all of it from this device, and it cannot be undone. Your reading settings stay as they are.</T>
        <Button kind="danger" label="Yes, delete everything" onPress={wipe} />
        <Button kind="secondary" label="No, keep my data" onPress={() => setWipeOpen(false)} />
      </Sheet>
    </>
  );
}

// ---------------------------------------------------------------- stats

const statIcons = {
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.6 2.3 2.8C10.8 8.6 11.4 5.6 12 3z"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.2c0-1.2 1.1-2 2.5-2s2.5.8 2.5 1.9c0 2.6-5 1.5-5 4 0 1.1 1.1 1.9 2.5 1.9s2.5-.8 2.5-2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  books: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
};

function Stat({ width, icon, tone, value, label, info }: { width: number; icon: keyof typeof statIcons; tone: string; value: string; label: string; info: { title: string; lines: string[] } }) {
  const t = useTheme();
  return (
    <View style={{ width, gap: 3, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Icon svg={statIcons[icon]} size={t.rem * 1.4} color={tone} width={1.9} />
        <InfoTip label={`About ${info.title.toLowerCase()}`} title={info.title} lines={info.lines} />
      </View>
      <T size="lg" w={800} lh={1.2} style={{ fontVariant: ['tabular-nums'] }}>
        {value}
      </T>
      <T size="xs" color={t.muted}>
        {label}
      </T>
    </View>
  );
}

/** A small "i" that opens a short explanation. */
export function InfoTip({ label, title, lines }: { label: string; title: string; lines: string[] }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => setOpen(true)} hitSlop={10} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
        <Icon svg='<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor"/>' size={20} color={t.muted} width={2} />
      </Pressable>
      <Sheet open={open} onClose={() => setOpen(false)} title={title}>
        {lines.map((line) => (
          <T key={line} reading>
            {line}
          </T>
        ))}
        <Button kind="secondary" label="Got it" onPress={() => setOpen(false)} />
      </Sheet>
    </>
  );
}

function BadgeIcon({ icon, done }: { icon: string; done: boolean }) {
  const t = useTheme();
  const size = t.rem * 3.6;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: done ? '#c99a2e' : t.surface2,
        borderWidth: done ? 2 : 0,
        borderColor: '#f6dc8a',
        shadowColor: '#000',
        shadowOpacity: done ? 0.35 : 0,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 6 },
        elevation: done ? 3 : 0,
      }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Icon svg={catalogue.badges[icon] ?? ''} size={t.rem * 1.8} color={done ? '#2b2004' : t.muted} width={2} />
    </View>
  );
}

// ---------------------------------------------------------------- the stage

const MOVES: Move[] = ['wave', 'cheer', 'laugh', 'think', 'wave', 'cheer'];
const QUIET = 4500;
const TRAVEL = 1700;
const HOLD = 2900;
const WIDE = 3200;
const RETURN = 650;

/**
 * The learner's character on its stage. A tap makes it do a move. Left alone, the
 * camera tours its details, as in a showroom, each with a caption. Nothing moves with
 * reduced motion.
 */
export function Stage({ character: shown }: { character?: import('../website').Character }) {
  const t = useTheme();
  const record = useRecord();
  const character = shown ?? record.me.character;
  const who = catalogue.cast[character.cast] ? character.cast : 'amara';
  const shots = catalogue.cast[who].showcase;
  const ref = useRef<CharacterHandle>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [caption, setCaption] = useState<{ label: string; detail: string } | null>(null);
  const tx = useRef(new Animated.Value(0)).current;
  const ty = useRef(new Animated.Value(0)).current;
  const zoom = useRef(new Animated.Value(1)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const step = useRef(0);
  const touring = useRef(false);
  const busy = useRef(false);
  const stageH = t.rem * 19;
  const walkerW = t.rem * 8.2;
  const walkerH = (walkerW * 222) / 120;
  const bg = backgroundColour(character.background);
  const name = character.name.trim();

  const camera = (shot: (typeof shots)[number] | null, ms: number, drift = 0) => {
    const easing = drift ? Easing.bezier(0.3, 0, 0.7, 1) : Easing.bezier(0.45, 0.05, 0.25, 1);
    let to = { x: 0, y: 0, z: 1 };
    if (shot && box.w) {
      const z = shot.zoom * (1 + 0.06 * drift);
      const left = box.w / 2 - walkerW / 2;
      const top = box.h - t.rem * 1.2 - walkerH;
      const x = left + (shot.x / 120) * walkerW;
      const y = top + (shot.y / 222) * walkerH;
      const across = drift * box.w * 0.015 * (step.current % 2 ? 1 : -1);
      // The rig scales about its centre, so the camera works from there.
      to = { x: box.w / 2 - z * x + across - (box.w / 2) * (1 - z), y: box.h * 0.47 - z * y - (box.h / 2) * (1 - z), z };
    }
    Animated.parallel([
      Animated.timing(tx, { toValue: to.x, duration: ms, easing, useNativeDriver: true }),
      Animated.timing(ty, { toValue: to.y, duration: ms, easing, useNativeDriver: true }),
      Animated.timing(zoom, { toValue: to.z, duration: ms, easing, useNativeDriver: true }),
    ]).start();
  };

  const after = (ms: number, then: () => void) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(then, ms);
  };

  const tour = () => {
    if (!shots.length || t.reduced) return;
    touring.current = true;
    const i = step.current % (shots.length + 1);
    if (i === shots.length) {
      setCaption(null);
      camera(null, TRAVEL);
      step.current += 1;
      after(TRAVEL + WIDE, tour);
      return;
    }
    const shot = shots[i];
    camera(shot, TRAVEL);
    after(TRAVEL, () => {
      setCaption({ label: shot.label, detail: shot.detail });
      camera(shot, HOLD, 1);
      step.current += 1;
      after(HOLD, tour);
    });
  };

  const wait = () => after(QUIET, tour);

  useEffect(() => {
    if (t.reduced || !box.w) return;
    wait();
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.reduced, box.w, who]);

  const tap = () => {
    if (touring.current) {
      touring.current = false;
      setCaption(null);
      camera(null, RETURN);
      step.current = 0;
    }
    if (!busy.current && !t.reduced) {
      busy.current = true;
      ref.current?.play(MOVES[Math.floor(Math.random() * MOVES.length)]);
      setTimeout(() => (busy.current = false), 1600);
    }
    wait();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name || 'Your character'}. Tap for a move.`}
      onPress={tap}
      onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      style={{ width: '100%', height: stageH, borderRadius: 28, backgroundColor: t.surface, overflow: 'hidden' }}
    >
      <Animated.View style={{ position: 'absolute', inset: 0, transform: [{ translateX: tx }, { translateY: ty }, { scale: zoom }] }}>
        {/* The studio: a soft glow in the character's colour, and the floor. */}
        <View style={{ position: 'absolute', left: '50%', top: stageH * 0.62 - t.rem * 8, marginLeft: -t.rem * 8, width: t.rem * 16, height: t.rem * 16, borderRadius: t.rem * 8, backgroundColor: bg, opacity: 0.38 }} />
        <View style={{ position: 'absolute', left: 0, right: 0, top: stageH * 0.82, height: Math.max(1, stageH * 0.015), backgroundColor: t.line, opacity: 0.6 }} />
        <View style={{ position: 'absolute', left: '50%', bottom: t.rem * 1.2, marginLeft: -walkerW / 2, width: walkerW, height: walkerH }}>
          <View style={{ position: 'absolute', left: '14%', right: '14%', bottom: walkerH * (8 / 222) - t.rem * 0.3, height: t.rem * 0.6, borderRadius: 999, backgroundColor: 'rgba(0,0,0,0.22)' }} />
          <Character ref={ref} cast={who} height={walkerH} />
        </View>
      </Animated.View>
      {caption ? (
        <View pointerEvents="none" style={{ position: 'absolute', left: t.rem * 0.8, bottom: t.rem * 0.8, maxWidth: '86%', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 14, backgroundColor: mix(t.surface, 90, t.ground) }}>
          <T size="xs" w={700} color={t.accent}>
            {caption.label}
          </T>
          <T size="sm" w={600} lh={1.3}>
            {caption.detail}
          </T>
        </View>
      ) : null}
    </Pressable>
  );
}

