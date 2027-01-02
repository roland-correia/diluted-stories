// Profile, as on the website (pages/profile/index.astro and scripts/profile.ts): the
// learner's character, their progress, the habits they planned, achievements, and settings.

import { useRef, useState, type RefObject } from 'react';
import { Pressable, View, useWindowDimensions, type ScrollViewInstance } from 'react-native';
import { client, clearProfile } from '../api';
import { Icon } from '../components/art';
import { bannerOf, GREEN, ownBanner, Stage, type BannerColours } from '../components/banners';
import { AgeSheet } from '../components/Birth';
import { Group } from '../components/cards';
import { backgroundColour } from '../components/Character';
import { Footer, Sheet } from '../components/shell';
import { catalogue } from '../content';
import { columnsIn } from '../../../client/src/text-scale';
import { eraseRecord, unlockedAchievements, useRecord } from '../learner';
import { freeBands } from '../library';
import { useNav } from '../nav';
import { useFacts } from '../progress';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, COLUMN, T, useTight } from '../ui';
import { achievements, formatDuration, POINTS, spaces } from '../website';

/** Points are gold everywhere. */
const GOLD: BannerColours = { back: '#ffc845', ink: '#2b1d00', light: '#ffd878', deep: '#f0b01f' };

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

export function Profile({ focus, scroll }: { focus?: 'stats' | 'settings'; scroll: RefObject<ScrollViewInstance | null> }) {
  const t = useTheme();
  const nav = useNav();
  const session = useSession();
  const { profile } = session;
  const record = useRecord();
  const facts = useFacts();
  const { width } = useWindowDimensions();
  const [wipeOpen, setWipeOpen] = useState(false);
  const [ageOpen, setAgeOpen] = useState(false);
  const [every, setEvery] = useState(false);
  const name = record.me.character.name.trim();
  const plans = [...record.me.plans].reverse();
  const rewards = t.settings.rewards === 'show';

  // Opened at one part, such as from the points chip.
  const scrolled = useRef(false);
  const place = (part: 'stats' | 'settings') => (e: { nativeEvent: { layout: { y: number } } }) => {
    if (scrolled.current || focus !== part) return;
    scrolled.current = true;
    const { y } = e.nativeEvent.layout;
    setTimeout(() => scroll.current?.scrollTo({ y: Math.max(0, y - 8), animated: !t.reduced }), 50);
  };

  // Earned ones and the next four to go for; the rest are a tap away.
  const unlocked = unlockedAchievements(facts);
  const locked = achievements.filter((a) => !unlocked.has(a.id));
  const listed = every ? achievements : achievements.filter((a) => unlocked.has(a.id) || locked.indexOf(a) < 4);
  const inner = Math.min(width, COLUMN + t.rem * 2.3) - t.rem * 2.3;
  const gap = t.rem * 0.7;
  const badgeWidth = columnsIn(inner, gap, t.rem * 8.6, t.scale).width;
  const tight = useTight();
  const half = tight || t.scale > 1.3 ? inner : Math.floor((inner - gap) / 2);

  async function wipe() {
    setWipeOpen(false);
    await eraseRecord('free');
    await client.signOut().catch(() => undefined);
    await clearProfile();
    await session.signedOut();
  }

  return (
    <>
      <View style={{ gap: t.rem * 0.75 }}>
        <Stage colours={ownBanner(backgroundColour(record.me.character.background))} me={record.me.character.cast} size={t.rem * 11} centred radius={28} style={{ height: t.rem * 11.8 }} />
        <T size="2xl" w={700} lh={1.2} align="center" header>
          {name || 'Profile'}
        </T>
        <Button kind="secondary" label="Edit" hint="Your name, character and background" onPress={() => nav.push({ name: 'character' })} style={{ alignSelf: 'center' }} />
      </View>

      <View onLayout={place('stats')}>
        <Group title="Progress">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            <Stat width={inner} icon="clock" colours={bannerOf('work')} value={formatDuration(facts.seconds)} label="Time" about={['Counts while you are using Good Call. It pauses after three minutes without a touch.']} />
            {rewards ? (
              <>
                <Stat width={half} icon="flame" colours={bannerOf('parenting')} value={days(facts.streak)} label={facts.bestStreak > facts.streak ? `Streak. Best: ${days(facts.bestStreak)}` : 'Streak'} title="Streak" about={['Answer a question, or spend a minute learning, to add a day.']} />
                <Stat
                  width={half}
                  icon="star"
                  colours={GOLD}
                  value={String(facts.points)}
                  label="Points"
                  about={[
                    `${POINTS.best} for a good call, ${POINTS.okay} for one that could be better, ${POINTS.risky} for trying, ${POINTS.moduleComplete} for finishing a module, ${POINTS.followThrough} for trying a habit, ${POINTS.dailyMix} for a daily mix of games, ${POINTS.weeklyChallenge} for the weekly challenge and ${POINTS.recap} for a recap.`,
                    'We plan to turn points into donations to charity. That has not started, so for now they add up.',
                  ]}
                />
              </>
            ) : null}
            <Stat width={half} icon="check" colours={GREEN} value={String(facts.goodCalls)} label="Good calls" about={['The answer that respects everyone involved and solves the problem. Only your first answer counts.']} />
            <Stat width={half} icon="books" colours={bannerOf('equality')} value={String(facts.modulesCompleted)} label="Modules" about={['Finished when you have answered every question.']} />
          </View>
        </Group>
      </View>

      {plans.length ? (
        <Group title="Habits">
          <View style={{ gap: 9 }}>
            {plans.map((plan) => {
              const done = plan.status === 'done';
              const skipped = plan.status === 'skipped';
              const cue = plan.cue.charAt(0).toUpperCase() + plan.cue.slice(1);
              return (
                <View key={`${plan.key}-${plan.made}-${plan.cue}`} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', paddingVertical: 13, paddingHorizontal: t.rem, borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
                  <View style={{ width: t.rem * 2, height: t.rem * 2, borderRadius: t.rem, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? t.best.bg : skipped ? t.surface2 : t.accentSoft }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                    <T w={800} lh={1} color={done ? t.best.ink : skipped ? t.muted : t.accent}>
                      {done ? '✓' : skipped ? '–' : '…'}
                    </T>
                  </View>
                  <View style={{ flex: 1 }}>
                    <T w={700} lh={1.3}>
                      {plan.name}
                    </T>
                    <T size="sm" color={t.muted}>
                      {done ? `Tried it.${rewards ? ` +${POINTS.followThrough} points` : ''}` : skipped ? 'Not for you' : `Planned: ${cue}`}
                    </T>
                  </View>
                </View>
              );
            })}
          </View>
        </Group>
      ) : null}

      {rewards ? (
        <Group title="Achievements">
          <T size="sm" color={t.muted}>
            {unlocked.size} of {achievements.length} unlocked
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            {listed.map((a) => {
              const done = unlocked.has(a.id);
              // Earned, it takes a colour, one after another as on Search.
              const { back, ink } = spaces[achievements.indexOf(a) % spaces.length].banner;
              const text = done ? a.praise : a.goal;
              return (
                <View
                  key={a.id}
                  accessible
                  accessibilityLabel={`${a.name}. ${text} ${done ? 'Unlocked.' : 'Locked.'}`}
                  style={{ width: badgeWidth, alignItems: 'center', gap: 8, paddingVertical: t.rem, paddingHorizontal: t.rem * 0.7, borderRadius: 20, backgroundColor: done ? back : 'transparent', borderWidth: 2, borderStyle: done ? 'solid' : 'dashed', borderColor: done ? back : t.line }}
                >
                  <View style={{ width: t.rem * 3.4, height: t.rem * 3.4, borderRadius: t.rem * 1.7, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? ink : t.surface2 }}>
                    <Icon svg={catalogue.badges[a.icon] ?? ''} size={t.rem * 1.7} color={done ? back : t.muted} width={2} />
                  </View>
                  <T size="sm" w={700} lh={1.25} align="center" color={done ? ink : t.muted}>
                    {a.name}
                  </T>
                  <T size="xs" lh={1.4} align="center" color={done ? ink : t.muted}>
                    {text}
                  </T>
                </View>
              );
            })}
          </View>
          {listed.length < achievements.length ? <Button kind="secondary" label="Show all" onPress={() => setEvery(true)} /> : null}
        </Group>
      ) : null}

      <View onLayout={place('settings')}>
        <Group title="Settings">
          {profile?.mode === 'trial' ? (
            <>
              <View style={{ flexDirection: tight ? 'column' : 'row', alignItems: tight ? 'stretch' : 'center', gap: t.rem, minHeight: t.rem * 4.2, paddingVertical: t.rem * 0.5, paddingLeft: t.rem, paddingRight: t.rem * 0.6, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }}>
                <View style={tight ? undefined : { flex: 1 }} accessible accessibilityLabel={`Age: ${freeBands.find((b) => b.value === profile.ageBand)?.label}`}>
                  <T size="sm" lh={1.35} color={t.muted}>
                    Age
                  </T>
                  <T w={700} lh={1.35}>
                    {freeBands.find((b) => b.value === profile.ageBand)?.label}
                  </T>
                </View>
                <Button kind="secondary" label="Change" hint="Asks for your date of birth" onPress={() => setAgeOpen(true)} />
              </View>
              <AgeSheet open={ageOpen} onClose={() => setAgeOpen(false)} profile={profile} />
              <Button kind="secondary" label="Join a class" onPress={() => nav.push({ name: 'join' })} />
              <Button kind="secondary" label="Delete my data" onPress={() => setWipeOpen(true)} />
            </>
          ) : profile?.mode === 'staff' ? (
            <Button kind="secondary" label="Back to classes" onPress={() => nav.reset({ name: 'staff-home' })} />
          ) : (
            <Button kind="secondary" label="Account" onPress={() => nav.push({ name: 'account' })} />
          )}
        </Group>
      </View>
      <Footer />

      <Sheet open={wipeOpen} onClose={() => setWipeOpen(false)} title="Delete your data?">
        <T reading>Your name, character, answers, habits, points and streak are kept on this device only. This removes them all, and it cannot be undone.</T>
        <Button kind="danger" label="Delete" onPress={wipe} />
        <Button kind="secondary" label="Keep" onPress={() => setWipeOpen(false)} />
      </Sheet>
    </>
  );
}

// ---------------------------------------------------------------- stats

const statIcons = {
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.6 2.3 2.8C10.8 8.6 11.4 5.6 12 3z"/>',
  star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  books: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
};

/** One number, on a colour as solid as the banners on Home, with a small "i" that says what counts towards it. */
function Stat({ width, icon, colours, value, label, title = label, about }: { width: number; icon: keyof typeof statIcons; colours: BannerColours; value: string; label: string; title?: string; about: string[] }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  const { back, ink, light } = colours;
  const round = t.rem * 8;
  return (
    <View style={{ width, gap: 3, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 20, overflow: 'hidden', backgroundColor: back }}>
      <View pointerEvents="none" style={{ position: 'absolute', right: -t.rem * 2.2, bottom: -t.rem * 3, width: round, height: round, borderRadius: round / 2, backgroundColor: light }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
        <View style={{ width: t.rem * 2.3, height: t.rem * 2.3, borderRadius: t.rem * 0.75, alignItems: 'center', justifyContent: 'center', backgroundColor: ink }}>
          <Icon svg={statIcons[icon]} size={t.rem * 1.35} color={back} width={2} />
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={`About ${title.toLowerCase()}`} onPress={() => setOpen(true)} hitSlop={8} style={{ width: 36, height: 36, marginRight: -8, alignItems: 'center', justifyContent: 'center' }}>
          <Icon svg='<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="1.3" fill="currentColor" stroke="none"/>' size={20} color={ink} width={2} />
        </Pressable>
      </View>
      <T size="xl" w={800} lh={1.2} color={ink} style={{ fontVariant: ['tabular-nums'] }}>
        {value}
      </T>
      <T size="sm" w={600} color={ink}>
        {label}
      </T>
      <Sheet open={open} onClose={() => setOpen(false)} title={title}>
        {about.map((line) => (
          <T key={line} reading>
            {line}
          </T>
        ))}
      </Sheet>
    </View>
  );
}
