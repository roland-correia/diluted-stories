// The character, as on the website (pages/profile/character.astro and
// scripts/character.ts): a name, who they play from the painted cast, and a background.
// Finishing a course brings a new character to choose; two achievements unlock a
// background each. Saved on this device and shown on Profile and in every scenario.

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Portrait } from '../components/Character';
import { Icon } from '../components/art';
import { RoundButton } from '../components/shell';
import { useCourseStates, useFacts } from '../components/books';
import { catalogue } from '../content';
import { unlockedAchievements, updateMe, useRecord } from '../learner';
import { useNav } from '../nav';
import { useTheme } from '../theme';
import { Button, Field, Screen, T } from '../ui';
import { achievements, backgrounds, bonusBackgrounds, type Character } from '../website';
import { InfoTip, Stage } from './Profile';

const backgroundNames = ['Mint', 'Sky', 'Peach', 'Lavender', 'Sand', 'Mist'];
const achievementName = (id: string) => achievements.find((a) => a.id === id)?.name ?? id;

export function CharacterEditor() {
  const t = useTheme();
  const nav = useNav();
  const record = useRecord();
  const facts = useFacts();
  const states = useCourseStates();
  const [draft, setDraft] = useState<Character>(record.me.character);
  const unlocked = unlockedAchievements(facts);

  const save = () => {
    updateMe((me) => ({ ...me, character: { ...draft, name: draft.name.trim().slice(0, 20) }, customised: true }));
    nav.back();
  };

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <RoundButton label="Back to your profile" icon="back" onPress={nav.back} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <T size="2xl" w={800} lh={1.12} header style={{ letterSpacing: -0.5 }}>
          Your character
        </T>
        <InfoTip
          label="About your character"
          title="Your character"
          lines={['Your character plays the main part in every scenario, and appears on your profile.', 'Finishing a course brings a new character to choose, as they join the cast.']}
        />
      </View>
      <Stage character={draft} />
      <Field
        label="Name"
        value={draft.name}
        onChangeText={(name) => setDraft({ ...draft, name })}
        maxLength={20}
        autoComplete="nickname"
        autoCapitalize="words"
        autoCorrect={false}
        placeholder="What should we call you?"
      />
      <View style={{ gap: 12 }} accessibilityRole="radiogroup" accessibilityLabel="Choose your character">
        <T w={700}>Choose your character</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {Object.entries(catalogue.cast).map(([id, member]) => {
            const course = member.unlock ? catalogue.courses.find((c) => c.id === member.unlock) : undefined;
            const locked = Boolean(member.unlock) && !states.get(member.unlock!)?.complete;
            const on = draft.cast === id;
            return (
              <Pressable
                key={id}
                accessibilityRole="radio"
                accessibilityState={{ checked: on, disabled: locked }}
                aria-checked={on}
                accessibilityLabel={locked && course ? `${member.name}. Finish ${course.shortName} to unlock.` : member.name}
                disabled={locked}
                onPress={() => setDraft({ ...draft, cast: id })}
                style={{ width: t.rem * 5.2, alignItems: 'center', gap: 6, opacity: locked ? 0.45 : 1 }}
              >
                <View style={{ borderRadius: 999, borderWidth: 3, borderColor: on ? t.accent : t.surface, transform: [{ scale: on ? 1.05 : 1 }] }}>
                  <Portrait character={{ ...draft, cast: id }} size={t.rem * 4.6} />
                </View>
                <T size="sm" w={700} lh={1.2} align="center">
                  {member.name}
                </T>
                {locked && course ? (
                  <T size="xs" color={t.muted} align="center">
                    Finish {course.shortName}
                  </T>
                ) : null}
              </Pressable>
            );
          })}
        </View>
        <T size="sm" color={t.muted}>
          More characters are on their way. Finishing a course will bring a new one to choose.
        </T>
      </View>
      <View style={{ gap: 12 }} accessibilityRole="radiogroup" accessibilityLabel="Background">
        <T w={700}>Background</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {backgrounds.map((colour, i) => (
            <Swatch key={colour} colour={colour} label={backgroundNames[i]} on={draft.background === i} onPress={() => setDraft({ ...draft, background: i })} />
          ))}
          {(Object.keys(bonusBackgrounds) as (keyof typeof bonusBackgrounds)[]).map((key) => {
            const needs = bonusBackgrounds[key].achievement;
            const open = unlocked.has(needs);
            return (
              <Swatch
                key={key}
                colour={bonusBackgrounds[key].colour}
                label={`${key === 'gold' ? 'Gold' : 'Racing green'}, unlocked by the ${achievementName(needs)} achievement`}
                on={draft.background === key}
                locked={!open}
                onPress={() => setDraft({ ...draft, background: key })}
              />
            );
          })}
        </View>
        <T size="sm" color={t.muted}>
          Two more backgrounds unlock with the Deep learner and Week strong achievements.
        </T>
      </View>
      <Button label="Save my character" onPress={save} />
      <Button kind="secondary" label="Cancel" onPress={nav.back} />
    </Screen>
  );
}

function Swatch({ colour, label, on, locked, onPress }: { colour: string; label: string; on: boolean; locked?: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: on, disabled: locked }}
      aria-checked={on}
      disabled={locked}
      onPress={onPress}
      style={{
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colour,
        borderWidth: 3,
        borderColor: t.surface,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: locked ? 0.55 : 1,
        outlineColor: on ? t.accent : t.line,
        outlineWidth: on ? 3 : 1,
        outlineStyle: 'solid',
      }}
    >
      {locked ? <Icon name="lock" size={18} color="#ffffff" width={2.2} /> : null}
    </Pressable>
  );
}
