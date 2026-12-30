// Asking for a date of birth: three plain number boxes, as GOV.UK does it, and how old that
// makes someone, so a slip is easy to see. Used to start, to join a class and to change age.

import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { saveProfile, clearProfile, type Profile } from '../api';
import { keptAge, startWaiting, withAge } from '../age';
import { useSession } from '../session';
import { useTheme } from '../theme';
import { Button, Notice, T } from '../ui';
import { grown } from '../../../client/src/text-scale';
import { changeAge, readBirth, yearsOld } from '../website';
import { longDate, Sheet, useToast } from './shell';

export interface Birth {
  day: string;
  month: string;
  year: string;
}
export const noBirth: Birth = { day: '', month: '', year: '' };

export const birthOf = ({ day, month, year }: Birth): Date | undefined => readBirth(day, month, year);

/** What to say when the boxes aren't a date someone could have been born on. */
export const birthError = ({ day, month, year }: Birth) => (day && month && year ? "That date doesn't look right. Check the day, month and year." : 'Fill in the day, month and year.');

export function BirthFields({ value, onChange, note, onSubmit }: { value: Birth; onChange: (birth: Birth) => void; note?: string; onSubmit?: () => void }) {
  const t = useTheme();
  const born = birthOf(value);
  const box = (part: keyof Birth, label: string, length: number, grow: number) => (
    <View style={{ flexGrow: grow, flexBasis: t.rem * 3.4 * grow, gap: 5 }}>
      <T size="sm" lh={1.3} color={t.muted}>
        {label}
      </T>
      <TextInput
        accessibilityLabel={`${label} you were born`}
        value={value[part]}
        // The box takes numbers only, so a pasted or typed full stop or space is dropped.
        onChangeText={(text) => onChange({ ...value, [part]: text.replace(/[^0-9]/g, '').slice(0, length) })}
        keyboardType="number-pad"
        inputMode="numeric"
        maxLength={length}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
        allowFontScaling={false}
        style={[
          t.font(600),
          { minHeight: Math.max(52, t.rem * 3.1), borderWidth: 1, borderRadius: 14, textAlign: 'center', color: t.ink, borderColor: t.line, backgroundColor: t.surface, fontSize: grown(t.size('md'), t.scale) },
        ]}
      />
    </View>
  );
  return (
    <View style={{ gap: 8 }} role="group" accessibilityLabel="Date of birth">
      <T w={600}>Date of birth</T>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {box('day', 'Day', 2, 1)}
        {box('month', 'Month', 2, 1)}
        {box('year', 'Year', 4, 1.5)}
      </View>
      {/* The line is always there, so nothing jumps when the age appears. */}
      <View accessibilityLiveRegion="polite" style={{ minHeight: t.rem * 1.6 }}>
        <T size="sm" w={born ? 700 : 400} color={born ? t.accent : t.muted}>
          {born ? `You're ${yearsOld(born)}` : note}
        </T>
      </View>
    </View>
  );
}

/** "Change", beside Age on the profile: the group only changes with a date of birth. */
export function AgeSheet({ open, onClose, profile }: { open: boolean; onClose: () => void; profile: Profile }) {
  const session = useSession();
  const toast = useToast();
  const [birth, setBirth] = useState(noBirth);
  const [error, setError] = useState('');

  const close = () => {
    setBirth(noBirth);
    setError('');
    onClose();
  };

  async function save() {
    const born = birthOf(birth);
    if (!born) return setError(birthError(birth));
    const change = changeAge(keptAge(profile), born);
    if (change.result === 'locked') return setError(`You moved up an age group not long ago. You can do it again on ${longDate(change.until)}.`);
    if (change.result === 'young') {
      // The free version is for 13 and over: back to the start, where it says so. Nothing is deleted.
      close();
      await startWaiting();
      await clearProfile();
      await session.signedOut();
      return;
    }
    const next = withAge(profile, change.kept);
    await saveProfile(next).catch(() => undefined);
    session.setProfile(next);
    close();
    toast(change.result === 'same' ? 'Nothing to change' : 'Age changed', change.result === 'same' ? 'You are in the right age group.' : 'You now see what suits your age.');
  }

  return (
    <Sheet open={open} onClose={close} title="Change age">
      <BirthFields value={birth} onChange={(next) => (setBirth(next), setError(''))} note="It stays on this device" onSubmit={save} />
      {error ? <Notice role="alert">{error}</Notice> : null}
      <Button label="Save" onPress={save} />
      <Button kind="secondary" label="Cancel" onPress={close} />
    </Sheet>
  );
}
