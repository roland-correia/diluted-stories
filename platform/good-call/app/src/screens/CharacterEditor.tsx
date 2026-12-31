// The character, as on the website (pages/profile/character.astro): a name, a face and a
// background colour, two of which come with an achievement. Kept on this device only, and
// shown on Home, on Profile and when a module is finished.

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Faces, Portrait } from '../components/Character';
import { Icon } from '../components/art';
import { RoundButton, useOpenSettings } from '../components/shell';
import { unlockedAchievements, updateMe, useRecord } from '../learner';
import { useNav } from '../nav';
import { useFacts } from '../progress';
import { useTheme } from '../theme';
import { Button, COLUMN, Field, Screen, T, Title } from '../ui';
import { achievements, backgrounds, bonusBackgrounds, type Character } from '../website';

const backgroundNames = ['Mint', 'Sky', 'Peach', 'Lavender', 'Sand', 'Mist'];

export function CharacterEditor() {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const { me } = useRecord();
  const [draft, setDraft] = useState<Character>(me.character);
  const unlocked = unlockedAchievements(useFacts());

  const save = () => {
    // Left empty, the name stays as it was.
    const name = draft.name.trim().slice(0, 20) || me.character.name;
    updateMe((m) => ({ ...m, character: { ...draft, name }, customised: true }));
    nav.back();
  };

  return (
    <Screen
      header={
        <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
          <RoundButton label="Back" icon="back" onPress={nav.back} />
          <RoundButton label="Settings" text="Aa" onPress={openSettings} />
        </View>
      }
    >
      <Title>Character</Title>
      <View style={{ alignItems: 'center' }}>
        <Portrait character={draft} size={t.rem * 9} />
      </View>
      <Field label="Name" value={draft.name} onChangeText={(name) => setDraft({ ...draft, name })} maxLength={20} autoComplete="nickname" autoCapitalize="words" autoCorrect={false} />
      <View style={{ gap: 12 }}>
        <T w={700}>Character</T>
        <Faces cast={draft.cast} background={draft.background} onChange={(cast) => setDraft({ ...draft, cast })} />
      </View>
      <View style={{ gap: 12 }} accessibilityRole="radiogroup" accessibilityLabel="Background">
        <T w={700}>Background</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {backgrounds.map((colour, i) => (
            <Swatch key={colour} colour={colour} label={backgroundNames[i]} on={draft.background === i} onPress={() => setDraft({ ...draft, background: i })} />
          ))}
          {(Object.keys(bonusBackgrounds) as (keyof typeof bonusBackgrounds)[]).map((key) => {
            const { achievement, colour } = bonusBackgrounds[key];
            const name = key === 'gold' ? 'Gold' : 'Racing green';
            const open = unlocked.has(achievement);
            return <Swatch key={key} colour={colour} label={open ? name : `${name}. To unlock: ${achievements.find((a) => a.id === achievement)?.goal}`} on={draft.background === key} locked={!open} onPress={() => setDraft({ ...draft, background: key })} />;
          })}
        </View>
      </View>
      <Button label="Save" onPress={save} />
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
      style={{ width: 52, height: 52, borderRadius: 26, padding: 3, borderWidth: on ? 3 : 1, borderColor: on ? t.accent : t.line, opacity: locked ? 0.5 : 1 }}
    >
      <View style={{ flex: 1, borderRadius: 26, backgroundColor: colour, alignItems: 'center', justifyContent: 'center' }}>{locked ? <Icon name="lock" size={18} color="#ffffff" width={2.2} /> : null}</View>
    </Pressable>
  );
}
