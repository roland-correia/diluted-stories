// The bars round anything read one screen at a time, a module (screens/Reader.tsx) or a recap
// (screens/Recap.tsx): the way out and how far along it is at the top, and the big button that
// says what happens next at the bottom, with Back and Listen on either side of it.

import type { ReactNode } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { useTheme } from '../theme';
import { COLUMN, T, useRoom } from '../ui';
import { useVoiceStatus } from '../voice';
import { RoundButton, useOpenSettings } from './shell';

/** `reached` is how far along it is, in hundredths. `children` go between the bar and the settings. */
export function ReadingTop({ reached, onClose, children }: { reached: number; onClose: () => void; children?: ReactNode }) {
  const t = useTheme();
  const openSettings = useOpenSettings();
  const narrow = useWindowDimensions().width < 360;
  return (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', paddingHorizontal: t.rem * 1.15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 7 : 11, minHeight: t.rem * 4 }}>
        <RoundButton label="Close" icon="close" onPress={onClose} />
        <View accessible accessibilityRole="progressbar" accessibilityLabel="Progress" accessibilityValue={{ min: 0, max: 100, now: reached }} style={{ flex: 1, height: t.rem * 0.5, borderRadius: 99, backgroundColor: t.surface2, overflow: 'hidden' }}>
          <View style={{ width: `${reached}%`, height: '100%', borderRadius: 99, backgroundColor: t.accent }} />
        </View>
        {children}
        <RoundButton label="Settings" text="Aa" onPress={openSettings} />
      </View>
    </View>
  );
}

export function ReadingFoot({ label, waiting = false, onNext, onBack, first, onListen }: { label: string; waiting?: boolean; onNext: () => void; onBack?: () => void; first?: boolean; onListen: () => void }) {
  const t = useTheme();
  const voice = useVoiceStatus();
  const narrow = useWindowDimensions().width < 360;
  const round = narrow ? 48 : Math.max(52, t.rem * 3.2);
  // What the main button's words have between the round ones.
  const words = useRoom() - (round + (narrow ? 7 : 11)) * (onBack ? 2 : 1) - 24;
  return (
    <View style={{ paddingHorizontal: t.rem * 1.15, paddingVertical: 10, backgroundColor: t.ground, borderTopWidth: 1, borderTopColor: t.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: narrow ? 7 : 11, width: '100%', maxWidth: COLUMN, alignSelf: 'center' }}>
        {onBack ? <RoundButton label="Back" icon="back" onPress={onBack} disabled={first} size={round} /> : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityState={{ disabled: waiting }}
          aria-disabled={waiting}
          onPress={onNext}
          style={({ pressed }) => ({ flex: 1, minWidth: 0, minHeight: round, borderRadius: 18, backgroundColor: t.accent, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 5, opacity: waiting ? 0.6 : 1, transform: [{ scale: pressed && !waiting && !t.reduced ? 0.98 : 1 }] })}
        >
          <T w={700} lh={1.2} color={t.accentInk} align="center" fit={words}>
            {label}
          </T>
        </Pressable>
        <RoundButton label={voice === 'idle' ? 'Listen' : 'Stop listening'} icon={voice === 'idle' ? 'play' : 'stop'} pressed={voice !== 'idle'} onPress={onListen} size={round} pulse={voice === 'preparing'} />
      </View>
    </View>
  );
}
