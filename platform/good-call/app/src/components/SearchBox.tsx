// The website's search box: a magnifying glass, then the words.

import { TextInput, View } from 'react-native';
import { grown } from '../../../client/src/text-scale';
import { useTheme } from '../theme';
import { Icon } from './art';

export function SearchBox({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (text: string) => void }) {
  const t = useTheme();
  return (
    <View style={{ justifyContent: 'center' }}>
      <View style={{ position: 'absolute', left: t.rem, zIndex: 1 }} pointerEvents="none">
        <Icon name="search" size={t.rem * 1.2} color={t.muted} />
      </View>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={t.muted}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="while-editing"
        allowFontScaling={false}
        style={[t.font(400), { minHeight: Math.max(48, t.rem * 3.25), paddingLeft: t.rem * 2.8, paddingRight: t.rem, borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale) }]}
      />
    </View>
  );
}
