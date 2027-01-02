// About, as on the website (pages/about.astro), opened from the footer: how it works, how
// answers are judged and what points are for.

import { View } from 'react-native';
import { Icon, Mark } from '../components/art';
import { Group } from '../components/cards';
import { Footer, openLink, RoundButton, TabBar, useOpenSettings } from '../components/shell';
import { useNav } from '../nav';
import { useSession } from '../session';
import { calls, mix, useTheme } from '../theme';
import { Beside, Button, COLUMN, Screen, T, useRoom, useTight } from '../ui';
import { POINTS } from '../website';

const icon = {
  shield: '<path d="M12 3.5l7 2.8v5.2c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  tick: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.3l2.4 2.4 4.6-5"/>',
  habit: '<rect x="4.5" y="5.5" width="15" height="14" rx="2"/><path d="M4.5 10h15M9 3.5v4M15 3.5v4M9.5 14.8l1.8 1.8 3.4-3.4"/>',
  listen: '<path d="M4.5 10v4h3.5l4.5 3.8V6.2L8 10z"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/>',
};

const verdictText = {
  best: 'Respects everyone involved and solves the problem.',
  okay: 'Avoids the worst, but leaves something undone.',
  risky: 'Likely to hurt someone, or you.',
} as const;

const points = [
  { value: POINTS.best, label: 'a good call' },
  { value: POINTS.okay, label: 'could be better' },
  { value: POINTS.risky, label: 'trying' },
  { value: POINTS.moduleComplete, label: 'finishing a module' },
  { value: POINTS.followThrough, label: 'trying a habit' },
  { value: POINTS.dailyMix, label: 'a daily mix of games' },
  { value: POINTS.weeklyChallenge, label: 'the weekly challenge' },
  { value: POINTS.recap, label: 'a recap' },
];

export function About() {
  const t = useTheme();
  const nav = useNav();
  const room = useRoom();
  const tight = useTight();
  const openSettings = useOpenSettings();
  const { profile } = useSession();
  const steps = [
    { icon: icon.tick, title: 'Answer, then see why', text: 'Your first answer counts. Every answer has its reason, whichever you choose.' },
    { icon: icon.habit, title: 'One habit to try', text: 'Each module ends with one. Pick when, and we ask how it went.' },
    { icon: icon.listen, title: 'Read or listen', text: 'Tap play and every step is read to you.' },
    profile?.mode === 'pupil'
      ? { icon: icon.shield, title: 'Private', text: 'No adverts and no tracking. Your teacher can see your answers. Your character, habits and time stay on this device.' }
      : { icon: icon.shield, title: 'Private', text: 'No account, no adverts and no tracking. Your progress stays on this device.' },
  ];
  const gap = t.rem * 0.7;
  const link = (label: string, url: string) => (
    <T size="xs" link color={t.muted} onPress={() => openLink(url)} style={{ textDecorationLine: 'underline' }}>
      {label}
    </T>
  );
  return (
    <Screen
      header={
        <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
          <RoundButton label="Back" icon="back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }))} />
          <RoundButton label="Settings" text="Aa" onPress={openSettings} />
        </View>
      }
      edges={['top', 'left', 'right']}
      bottom={<TabBar onTab={(tab) => nav.reset({ name: 'tabs', tab })} />}
    >
      <View style={{ alignItems: 'center', gap: t.rem * 0.75 }}>
        <Mark size={t.rem * 5.5} />
        <T size="2xl" w={700} lh={1.2} align="center" header>
          Practice for the moments that matter
        </T>
        <T color={t.muted} align="center">
          Consent, money, work, family, fairness: moments where the right thing to do is not obvious, or is obvious and still hard.
        </T>
      </View>

      <Group title="How it works">
        <View style={{ borderRadius: 24, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, padding: t.rem * 1.05, gap: t.rem * 1.1 }}>
          {steps.map((step, i) => (
            <View key={step.title}>
              {i < steps.length - 1 && !tight ? <View style={{ position: 'absolute', left: t.rem * 1.3 - 1, top: t.rem * 2.8, bottom: -t.rem, width: 2, borderRadius: 2, backgroundColor: mix(t.accent, 30, t.line) }} /> : null}
              <Beside
                gap={t.rem * 0.9}
                inset={t.rem * 2.1 + 2}
                align="flex-start"
                space={3}
                picture={
                  <View style={{ width: t.rem * 2.6, height: t.rem * 2.6, borderRadius: t.rem * 1.3, alignItems: 'center', justifyContent: 'center', backgroundColor: t.accentSoft }}>
                    <Icon svg={step.icon} size={t.rem * 1.35} color={t.accent} width={1.9} />
                  </View>
                }
              >
                <T size="md" w={700} lh={1.3} header>
                  {step.title}
                </T>
                <T size="sm" color={t.muted} lh={1.55}>
                  {step.text}
                </T>
              </Beside>
            </View>
          ))}
        </View>
      </Group>

      <Group title="Verdicts">
        <View style={{ gap: t.rem * 0.6 }}>
          {(['best', 'okay', 'risky'] as const).map((call) => (
            <View key={call} style={{ paddingVertical: t.rem * 0.95, paddingHorizontal: t.rem * 1.05, borderRadius: 18, borderWidth: 1, borderColor: t[call].line, backgroundColor: t[call].bg }}>
              <Beside
                gap={t.rem * 0.85}
                inset={t.rem * 2.1 + 2}
                align="flex-start"
                space={3}
                picture={
                  <View style={{ width: t.rem * 2.2, height: t.rem * 2.2, borderRadius: t.rem * 1.1, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
                    <T w={800} lh={1} color={t[call].ink}>
                      {calls[call].mark}
                    </T>
                  </View>
                }
              >
                <T size="md" w={700} lh={1.3} color={t[call].ink} header>
                  {calls[call].label}
                </T>
                <T size="sm" lh={1.55} color={t[call].ink}>
                  {verdictText[call]}
                </T>
              </Beside>
            </View>
          ))}
        </View>
      </Group>

      <Group title="Points">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
          {points.map((item) => (
            <View key={item.label} accessible accessibilityLabel={`${item.value} points for ${item.label === 'could be better' ? 'an answer that could be better' : item.label}`} style={{ width: tight ? room : Math.floor((room - gap) / 2), gap: 3, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
              <T size="lg" w={700} lh={1.2} color={t.gold}>
                {item.value}
              </T>
              <T size="sm" color={t.muted}>
                {item.label}
              </T>
            </View>
          ))}
        </View>
        <T size="sm" color={t.muted}>
          We plan to turn points into donations to charity. That has not started, so for now they add up. They cannot be bought or sold.
        </T>
      </Group>

      <Button kind="secondary" label="See how far we've come" onPress={() => nav.push({ name: 'journey' })} />
      <T size="xs" color={t.muted} lh={1.6}>
        Characters by {link('DiceBear', 'https://www.dicebear.com/styles/jonna/')}, in the Jonna style (CC0 1.0). Scenes and icons are drawn for Good Call. The read-aloud voice was recorded with {link('Kokoro', 'https://huggingface.co/hexgrad/Kokoro-82M')}, an open voice model (Apache 2.0).
      </T>
      <Footer />
    </Screen>
  );
}
