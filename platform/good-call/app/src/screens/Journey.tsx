// Journey, as on the website (pages/journey.astro): how Good Call has changed since its
// first version, with a picture of each and why. The pictures are part of the app, and one
// opens larger with a tap.

import { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ownBanner, Stage } from '../components/banners';
import { Group, TermList } from '../components/cards';
import { Footer, longDate, RoundButton, TabBar, Ticks, useOpenSettings } from '../components/shell';
import { pictures } from '../content/journey';
import { useNav } from '../nav';
import { useTheme } from '../theme';
import { Button, COLUMN, Screen, T, useRoom } from '../ui';
import { lessons, nextSteps, spaces, stages, type Stage as JourneyStage } from '../website';

type Shot = JourneyStage['shots'][number];

/** Every picture is a phone screen, 540 by 1169. */
const TALL = 1169 / 540;

export function Journey() {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const room = useRoom();
  const [shown, setShown] = useState<Shot | null>(null);
  const back = () => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }));
  const gap = t.rem * 0.8;
  const inner = room - t.rem * 1.5;
  const picture = Math.min((inner - gap) / 2, t.rem * 11);
  return (
    <Screen
      edges={['top', 'left', 'right']}
      header={
        <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
          <RoundButton label="Back" icon="back" onPress={back} />
          <RoundButton label="Settings" text="Aa" onPress={openSettings} />
        </View>
      }
      bottom={<TabBar onTab={(tab) => nav.reset({ name: 'tabs', tab })} />}
    >
      <Stage colours={ownBanner('#bfe6d5')} face="afro" size={Math.min(t.rem * 8, room * 0.42)}>
        <View style={{ minHeight: t.rem * 8.6, justifyContent: 'center', gap: 4, padding: t.rem * 1.15, width: t.scale > 1.3 ? '100%' : '64%' }}>
          <T size="2xl" w={800} lh={1.15} header color="#14201b">
            Journey
          </T>
          <T size="sm" lh={1.45} color="#14201b">
            How Good Call has changed since its first version, and why
          </T>
        </View>
      </Stage>

      <View>
        {stages.map((stage, i) => (
          <View key={stage.title} style={{ flexDirection: 'row', gap: t.rem * 0.8 }}>
            {/* The line down the side, with a dot for each stage. */}
            <View style={{ width: t.rem * 0.7, alignItems: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              <View style={{ width: 14, height: 14, marginTop: 5, borderRadius: 7, backgroundColor: spaces[i % spaces.length].banner.back }} />
              {i < stages.length - 1 ? <View style={{ flex: 1, width: 3, marginTop: 6, borderRadius: 2, backgroundColor: t.line }} /> : null}
            </View>
            <View style={{ flex: 1, gap: t.rem * 0.55, paddingBottom: t.rem * 2.2 }}>
              <T size="sm" w={600} lh={1.4} color={t.muted}>
                {longDate(stage.date)}
              </T>
              <T size="lg" w={700} lh={1.25} header>
                {stage.title}
              </T>
              <T reading>{stage.changed}</T>
              <T reading color={t.muted}>
                <T w={700}>Why. </T>
                {stage.why}
              </T>
              <View style={{ flexDirection: 'row', gap, marginTop: t.rem * 0.35 }}>
                {stage.shots.map((shot) => (
                  <Pressable
                    key={shot.file}
                    accessibilityRole="imagebutton"
                    accessibilityLabel={shot.alt}
                    accessibilityHint="Shows it larger"
                    onPress={() => setShown(shot)}
                    style={({ pressed }) => ({ width: picture, height: picture * TALL, borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: pressed ? t.accent : t.line, backgroundColor: t.surface2 })}
                  >
                    <Image source={pictures[shot.file]} style={{ width: '100%', height: '100%' }} resizeMode="cover" accessible={false} />
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        ))}
      </View>

      <Group title="What we have learned">
        <TermList items={lessons} />
      </Group>
      <Group title="Where we want to go">
        <Ticks items={nextSteps} plain />
      </Group>
      <Button label="Back to Home" onPress={() => nav.reset({ name: 'tabs', tab: 'home' })} />
      <Footer />
      <Picture shot={shown} onClose={() => setShown(null)} />
    </Screen>
  );
}

/** One picture, as large as the screen allows. Tapping anywhere closes it. */
function Picture({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const top = insets.top + t.rem * 3.6;
  const wide = Math.min(width - t.rem * 2, (height - top - insets.bottom - t.rem) / TALL, 540);
  return (
    <Modal visible={Boolean(shot)} transparent animationType={t.reduced ? 'none' : 'fade'} onRequestClose={onClose} statusBarTranslucent>
      <View accessibilityViewIsModal style={{ flex: 1, backgroundColor: 'rgba(5, 8, 7, 0.92)' }}>
        <Pressable accessible={false} onPress={onClose} style={{ position: 'absolute', inset: 0 }} />
        <ScrollView contentContainerStyle={{ alignItems: 'center', paddingTop: top, paddingBottom: insets.bottom + t.rem }} pointerEvents="box-none">
          {shot ? (
            <Pressable accessibilityRole="image" accessibilityLabel={shot.alt} onPress={onClose}>
              <Image source={pictures[shot.file]} style={{ width: wide, height: wide * TALL, borderRadius: 22 }} resizeMode="contain" />
            </Pressable>
          ) : null}
        </ScrollView>
        <View style={{ position: 'absolute', top: insets.top + t.rem * 0.5, right: t.rem }}>
          <RoundButton label="Close" icon="close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
