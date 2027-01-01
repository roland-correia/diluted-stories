// The website's search box: a magnifying glass, then the words, and a cross to clear them.
// While it is empty, ideas of what to look for are typed out in it, for one round or until it
// is used (the website's lib/ideas.ts). With reduced motion or a screen reader, one stays still.

import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Platform, Pressable, TextInput, View, type TextInputInstance } from 'react-native';
import { grown } from '../../../client/src/text-scale';
import { useTheme } from '../theme';
import { round, saying, typing } from '../website';
import { Icon } from './art';

export function SearchBox({ label, placeholder, ideas = [], value, onChange }: { label: string; placeholder?: string; ideas?: string[]; value: string; onChange: (text: string) => void }) {
  const t = useTheme();
  const box = useRef<TextInputInstance>(null);
  const [inUse, setInUse] = useState(false);
  const [idea, setIdea] = useState('');
  const mine = useRef<string[]>([]);
  // The same ideas in a new list aren't a reason to start again.
  const key = ideas.join('|');
  useEffect(() => {
    if (inUse || value || !key) return;
    mine.current = round(key.split('|'), Math.random());
    const steps = typing(mine.current);
    let timer: ReturnType<typeof setTimeout>;
    let over = false;
    const next = () => {
      const step = steps.next().value;
      if (!step) return;
      setIdea(step.text);
      timer = setTimeout(next, step.ms);
    };
    // A browser can't say whether a screen reader is on, and the question is always answered yes there.
    void (Platform.OS === 'web' ? Promise.resolve(false) : AccessibilityInfo.isScreenReaderEnabled()).then((spoken) => {
      if (over) return;
      if (t.reduced || spoken) setIdea(mine.current[0]);
      else next();
    });
    return () => {
      over = true;
      clearTimeout(timer);
    };
  }, [inUse, value, key, t.reduced]);

  return (
    <View style={{ justifyContent: 'center' }}>
      <View style={{ position: 'absolute', left: t.rem, zIndex: 1 }} pointerEvents="none">
        <Icon name="search" size={t.rem * 1.2} color={t.muted} />
      </View>
      <TextInput
        ref={box}
        keyboardAppearance={t.scheme}
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder ?? saying(inUse ? (mine.current.find((whole) => whole.startsWith(idea)) ?? idea) : idea)}
        onFocus={() => setInUse(true)}
        onBlur={() => setInUse(false)}
        placeholderTextColor={t.muted}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        allowFontScaling={false}
        style={[t.font(400), { minHeight: Math.max(48, t.rem * 3.25), paddingLeft: t.rem * 2.8, paddingRight: value ? t.rem * 3.2 : t.rem, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale) }]}
      />
      {value ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear"
          onPress={() => {
            onChange('');
            box.current?.focus();
          }}
          style={{ position: 'absolute', right: 4, width: Math.max(44, t.rem * 2.75), height: Math.max(44, t.rem * 2.75), alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="close" size={t.rem * 1.15} color={t.muted} width={2.2} />
        </Pressable>
      ) : null}
    </View>
  );
}
