// About, as on the website (pages/about.astro), opened by the Good Call mark at the end
// of the tab bar: a welcome from the first of the cast, who it is for, what Good Call
// stands for, how it works, how answers are judged, points, and supporting Good Call.

import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { View, type ScrollViewInstance } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';
import { Character, type CharacterHandle } from '../components/Character';
import { Icon } from '../components/art';
import { Footer, openLink, WEBSITE } from '../components/shell';
import { useNav } from '../nav';
import { useSession } from '../session';
import { calls, mix, useTheme } from '../theme';
import { Button, T } from '../ui';
import { DEFAULT_CAST, POINTS } from '../website';

const icon = {
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  speech: '<path d="M5 5.5C5 4.7 5.7 4 6.5 4h11c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H10l-5 4z"/><path d="M9 9.5h6"/>',
  calm: '<path d="M4 10c2.7-3 5.3-3 8 0s5.3 3 8 0"/><path d="M4 15c2.7-3 5.3-3 8 0s5.3 3 8 0"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  care: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M6.4 6.4l3.3 3.3M17.6 6.4l-3.3 3.3M6.4 17.6l3.3-3.3M17.6 17.6l-3.3-3.3"/>',
  shield: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  briefcase: '<rect x="4" y="7.5" width="16" height="11.5" rx="2"/><path d="M9 7.5V6c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5v1.5M4 12.5h16"/>',
  book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
  screen: '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 17.5h3"/>',
  tick: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.3l2.4 2.4 4.6-5"/>',
  habit: '<rect x="4.5" y="5.5" width="15" height="14" rx="2"/><path d="M4.5 10h15M9 3.5v4M15 3.5v4M9.5 14.8l1.8 1.8 3.4-3.4"/>',
  listen: '<path d="M4.5 10v4h3.5l4.5 3.8V6.2L8 10z"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5.2 20c.9-3.7 3.6-5.6 6.8-5.6s5.9 1.9 6.8 5.6"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.2c0-1.2 1.1-2 2.5-2s2.5.8 2.5 1.9c0 2.6-5 1.5-5 4 0 1.1 1.1 1.9 2.5 1.9s2.5-.8 2.5-2"/>',
};

const values = [
  { icon: icon.heart, term: 'Respect', text: "Every scenario starts from everyone's right to be treated with dignity." },
  { icon: icon.speech, term: 'Honesty', text: 'Real situations, plainly told, without shaming anyone for not knowing yet.' },
  { icon: icon.calm, term: 'Calm', text: 'No timers, no leaderboards and no pressure. Learning sticks when you feel safe.' },
  { icon: icon.lock, term: 'Privacy', text: 'No tracking, and nothing shared about you unless you join through your school, college or NGO.' },
  { icon: icon.care, term: 'Care', text: 'Support is always one tap away, and every course points to charities doing the real work.' },
];

const verdictText = {
  best: 'The choice that respects everyone involved and solves the problem.',
  okay: 'It avoids the worst outcome but leaves something undone.',
  risky: 'It is likely to hurt someone, or you.',
} as const;

function Chip({ svg, gold }: { svg: string; gold?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ width: t.rem * 2.6, height: t.rem * 2.6, borderRadius: t.rem * 1.3, alignItems: 'center', justifyContent: 'center', backgroundColor: gold ? t.goldSoft : t.accentSoft }}>
      <Icon svg={svg} size={t.rem * 1.35} color={gold ? t.gold : t.accent} width={1.9} />
    </View>
  );
}

function Row({ svg, title, children }: { svg: string; title: string; children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: t.rem * 0.9, alignItems: 'flex-start' }}>
      <Chip svg={svg} />
      <View style={{ flex: 1, gap: 3 }}>
        <T size="md" w={700} lh={1.3}>
          {title}
        </T>
        <T size="sm" color={t.muted} lh={1.55}>
          {children}
        </T>
      </View>
    </View>
  );
}

const card = (t: ReturnType<typeof useTheme>) => ({ borderRadius: 20, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }) as const;

export function About({ scroll }: { scroll: RefObject<ScrollViewInstance | null> }) {
  const t = useTheme();
  const nav = useNav();
  const { profile } = useSession();
  const host = useRef<CharacterHandle>(null);
  const pupil = profile?.mode === 'pupil';
  const howAt = useRef(0);

  // The host waves hello.
  useEffect(() => {
    if (t.reduced) return;
    const timer = setTimeout(() => host.current?.play('wave'), 500);
    return () => clearTimeout(timer);
  }, [t.reduced]);

  const steps = [
    { icon: icon.book, title: 'Every course is a book', text: 'Short modules: an intro, a few cards to tap through, the key words, then the questions, and what you learned.' },
    { icon: icon.screen, title: 'One screen at a time', text: 'A break is offered after every five questions. Five a day is plenty.' },
    { icon: icon.tick, title: 'Answer first, then the reason', text: 'No timer. Your first answer is the one that counts, and every answer comes with its reason.' },
    { icon: icon.habit, title: 'One habit to try', text: 'Each module ends with a habit. Plan when, add a reminder if you like, and we ask how it went next time.' },
    { icon: icon.listen, title: 'Listen as well as read', text: "Tap Listen and a friendly voice reads every step to you, or choose your device's own voice under Aa." },
    { icon: icon.person, title: 'Your character', text: 'Your character plays the main part in every scene. Tap them for a move. Finishing a course brings a new character to choose.' },
    pupil
      ? { icon: icon.shield, title: 'Joined with your class', text: 'Your answers are saved with your class, so your teacher can see how it is going. Your character, habits and time stay on this device.' }
      : { icon: icon.shield, title: 'No account needed', text: 'Your progress is saved on this device, and nowhere else.' },
  ];
  const points = [
    { value: POINTS.best, label: 'for a good call' },
    { value: POINTS.okay, label: 'for one that could be better' },
    { value: POINTS.risky, label: 'for trying' },
    { value: POINTS.followThrough, label: 'each time you try a habit you planned' },
    { value: POINTS.dailyMix, label: 'for finishing a daily mix of games, once a day', wide: true },
    { value: POINTS.courseComplete, label: 'for finishing a course', wide: true },
  ];

  // The welcome's figure: the top of the character, cropped as on the website (12 2 96 118 of 120 x 222).
  const artW = t.rem * 11.5;
  const k = artW / 96;

  return (
    <>
      <View style={{ alignItems: 'center', gap: t.rem * 0.4, overflow: 'hidden', paddingHorizontal: t.rem * 1.25, paddingBottom: t.rem * 1.4, borderRadius: 28, borderWidth: 1, borderColor: t.line }}>
        <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
<Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="aboutBg" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={t.accentSoft} />
              <Stop offset="0.62" stopColor={t.surface} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#aboutBg)" />
        </Svg>
</View>
        <Svg style={{ position: 'absolute', top: t.rem * 5.5 - t.rem * 8.5, alignSelf: 'center' }} width={t.rem * 17} height={t.rem * 17}>
          <Defs>
            <RadialGradient id="aboutGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor={t.accent} stopOpacity={0.22} />
              <Stop offset="1" stopColor={t.accent} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#aboutGlow)" />
        </Svg>
        <View style={{ width: artW, height: t.rem * 13, marginBottom: -t.rem * 0.6, overflow: 'hidden' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={{ position: 'absolute', left: -12 * k, top: -2 * k }}>
            <Character ref={host} cast={DEFAULT_CAST} height={222 * k} />
          </View>
        </View>
        <T size="sm" w={700} color={t.accent} style={{ letterSpacing: 0.6 }}>
          About Good Call
        </T>
        <T size="2xl" w={800} lh={1.12} align="center" header style={{ letterSpacing: -0.5 }}>
          Practice for the moments that matter
        </T>
        <T color={t.muted} align="center" style={{ maxWidth: t.rem * 30, marginTop: 6 }}>
          Each scenario is a moment where the right thing to do is not obvious, or is obvious and still hard. You choose, and then you see the reasoning.
        </T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, width: '100%', marginTop: t.rem * 0.5 }}>
          <Button label="Find a course" onPress={() => nav.reset({ name: 'tabs', tab: 'explore' })} style={{ flexGrow: 1 }} />
          <Button kind="secondary" label="How it works" onPress={() => scroll.current?.scrollTo({ y: Math.max(0, howAt.current - 8), animated: !t.reduced })} style={{ flexGrow: 1 }} />
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <T size="lg" w={700} lh={1.2} header>
          Who it is for
        </T>
        <View style={[card(t), { padding: t.rem }]}>
          <Row svg={icon.heart} title="It starts with consent">
            That is where a bad call does the most harm, and it is for everyone. Anyone can misjudge a situation. Anyone can have their own boundary ignored.
          </Row>
        </View>
        <View style={[card(t), { padding: t.rem }]}>
          <Row svg={icon.briefcase} title="And it gets you ready for work">
            For anyone preparing for job applications and training without extra time or support, including many neurodivergent applicants. Timed tests reward people who already know the unwritten rules. Good Call writes the rules down.
          </Row>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <T size="lg" w={700} lh={1.2} header>
          What we stand for
        </T>
        <View style={[card(t), { paddingHorizontal: t.rem, paddingVertical: 4 }]}>
          {values.map((v, i) => (
            <View key={v.term} style={{ paddingVertical: t.rem * 0.85, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
              <Row svg={v.icon} title={v.term}>
                {v.text}
              </Row>
            </View>
          ))}
        </View>
      </View>

      <View style={{ gap: 12 }} onLayout={(e) => (howAt.current = e.nativeEvent.layout.y)}>
        <T size="lg" w={700} lh={1.2} header>
          How it works
        </T>
        <View style={[card(t), { padding: t.rem, gap: t.rem * 1.1 }]}>
          {steps.map((s, i) => (
            <View key={s.title}>
              {i < steps.length - 1 ? (
                <View style={{ position: 'absolute', left: t.rem * 1.3 - 1, top: t.rem * 2.8, bottom: -t.rem, width: 2, borderRadius: 2, backgroundColor: mix(t.accent, 30, t.line) }} />
              ) : null}
              <Row svg={s.icon} title={s.title}>
                {s.text}
              </Row>
            </View>
          ))}
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <T size="lg" w={700} lh={1.2} header>
          How answers are judged
        </T>
        <T color={t.muted}>Real situations are rarely just right or wrong, so there are three verdicts.</T>
        {(['best', 'okay', 'risky'] as const).map((call) => (
          <View key={call} style={{ flexDirection: 'row', gap: t.rem * 0.85, alignItems: 'flex-start', paddingVertical: t.rem * 0.95, paddingHorizontal: t.rem, borderRadius: 18, borderWidth: 1, borderColor: t[call].line, backgroundColor: t[call].bg }}>
            <View style={{ width: t.rem * 2.2, height: t.rem * 2.2, borderRadius: t.rem * 1.1, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
              <T w={800} lh={1} color={t[call].ink}>
                {calls[call].mark}
              </T>
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <T size="md" w={700} lh={1.3} color={t[call].ink}>
                {calls[call].label}
              </T>
              <T size="sm" lh={1.55} color={t[call].ink}>
                {verdictText[call]}
              </T>
            </View>
          </View>
        ))}
        <View style={{ paddingLeft: t.rem, borderLeftWidth: 3, borderLeftColor: t.accent, paddingVertical: 3 }}>
          <T size="md" w={700} lh={1.4}>
            Every answer has its reason. The reason is the point, not the score.
          </T>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <T size="lg" w={700} lh={1.2} header>
          About points
        </T>
        <T color={t.muted}>You collect points as you learn.</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.7 }}>
          {points.map((p) => (
            <View key={p.label} style={{ flexBasis: p.wide ? '100%' : '46%', flexGrow: 1, gap: 3, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
              <Icon svg={icon.coin} size={t.rem * 1.4} color={t.gold} width={1.9} />
              <T size="lg" w={800} lh={1.2}>
                {p.value} points
              </T>
              <T size="xs" color={t.muted}>
                {p.label}
              </T>
            </View>
          ))}
        </View>
        <View style={{ gap: 10, paddingVertical: t.rem * 0.95, paddingHorizontal: t.rem, borderRadius: 18, backgroundColor: t.goldSoft, borderLeftWidth: 3, borderLeftColor: t.gold }}>
          <T size="sm">
            We are working on turning the points you collect into real donations to charities connected to each course. That is not released yet, so for now points simply add up. Points cannot be bought or sold.
          </T>
          <T size="sm">Each course links to charities working on what it teaches. They are not partners of Good Call and do not endorse it.</T>
        </View>
      </View>

      <Button kind="secondary" label="See how far we've come" hint="Opens in your browser" onPress={() => openLink(`${WEBSITE}/journey/`)} />

      <View style={{ alignItems: 'center', gap: t.rem * 0.8, paddingVertical: t.rem * 1.4, paddingHorizontal: t.rem * 1.2, borderRadius: 24, borderWidth: 1, borderColor: mix(t.gold, 35, t.line), backgroundColor: mix(t.goldSoft, 70, t.surface) }}>
        <Chip svg={icon.heart} gold />
        <T size="lg" w={700} header>
          Support Good Call
        </T>
        <T color={t.muted}>
          Good Call is free, with no account and no tracking, so that anyone can practise the moments that matter. If you would like to help us write more courses and reach more schools, colleges and NGOs, you will soon be able to donate to Good Call directly.
        </T>
        <Button kind="gold" label="Donate to Good Call" disabled onPress={() => undefined} hint="Donations are opening soon." style={{ alignSelf: 'stretch' }} />
        <T size="sm" color={t.muted}>
          Donations are opening soon.
        </T>
      </View>

      <View style={{ gap: 10 }}>
        <T size="xs" color={t.muted} lh={1.6}>
          Please read the{' '}
          <T size="xs" color={t.muted} link onPress={() => openLink(`${WEBSITE}/disclaimer/`)} style={{ textDecorationLine: 'underline' }}>
            disclaimer
          </T>{' '}
          and the{' '}
          <T size="xs" color={t.muted} link onPress={() => openLink(`${WEBSITE}/privacy/`)} style={{ textDecorationLine: 'underline' }}>
            privacy notice
          </T>{' '}
          before you use Good Call.
        </T>
        <T size="xs" color={t.muted} lh={1.6}>
          Illustrations and book covers are drawn for Good Call. The characters were made for Good Call with an image tool, from our own brief, and are original. The read-aloud voice was recorded with{' '}
          <T size="xs" color={t.muted} link onPress={() => openLink('https://huggingface.co/hexgrad/Kokoro-82M')} style={{ textDecorationLine: 'underline' }}>
            Kokoro
          </T>
          , an open voice model (Apache 2.0).
        </T>
      </View>
      <Footer />
    </>
  );
}
