// The website's search box: a magnifying glass, then the words, and a cross to clear them.

import { useRef } from 'react';
import { Pressable, TextInput, View, type TextInputInstance } from 'react-native';
import { grown } from '../../../client/src/text-scale';
import { useTheme } from '../theme';
import { Icon } from './art';

export function SearchBox({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (text: string) => void }) {
  const t = useTheme();
  const box = useRef<TextInputInstance>(null);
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
        placeholder={placeholder}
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
