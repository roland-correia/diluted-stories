// Shared building blocks. Nothing here animates, so there is no motion to reduce.

import { useEffect, type ReactNode } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './theme';

export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const t = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.ground }} edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.column}>{children}</View>
      </ScrollView>
      {footer ? (
        <View style={[styles.footer, { borderTopColor: t.line, backgroundColor: t.ground }]}>
          <View style={styles.column}>{footer}</View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

export function Title({ children }: { children: ReactNode }) {
  const t = useTheme();
  return (
    <Text accessibilityRole="header" style={[styles.title, { color: t.ink }]}>
      {children}
    </Text>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  const t = useTheme();
  return (
    <Text accessibilityRole="header" style={[styles.heading, { color: t.ink }]}>
      {children}
    </Text>
  );
}

export function Body({ children, muted }: { children: ReactNode; muted?: boolean }) {
  const t = useTheme();
  return <Text style={[styles.body, { color: muted ? t.muted : t.ink }]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  disabled,
  hint,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary';
  disabled?: boolean;
  hint?: string;
}) {
  const t = useTheme();
  const primary = kind === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      accessibilityHint={hint}
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: primary ? t.accent : t.surface,
          borderColor: primary ? t.accent : t.line,
          opacity: disabled ? 0.55 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[styles.buttonText, { color: primary ? t.accentInk : t.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, onPress, label, selected, tone }: { children: ReactNode; onPress?: () => void; label?: string; selected?: boolean; tone?: { bg: string; line: string } }) {
  const t = useTheme();
  const style = [
    styles.card,
    { backgroundColor: tone?.bg ?? t.surface, borderColor: selected ? t.accent : tone?.line ?? t.line, borderWidth: selected ? 2 : 1 },
  ];
  if (!onPress) return <View style={style}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [style, pressed && { opacity: 0.85 }]}>
      {children}
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const t = useTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: t.ink }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={t.muted}
        style={[styles.input, { color: t.ink, backgroundColor: t.surface, borderColor: t.line }]}
        {...props}
      />
    </View>
  );
}

/** A row of choices, one picked (radio buttons). */
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T | null; onChange: (v: T) => void }) {
  const t = useTheme();
  return (
    <View style={styles.field} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={[styles.label, { color: t.ink }]}>{label}</Text>
      <View style={styles.choices}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="radio"
              accessibilityLabel={o.label}
              accessibilityState={{ checked: on }}
              onPress={() => onChange(o.value)}
              style={[styles.choice, { backgroundColor: on ? t.accent : t.surface, borderColor: on ? t.accent : t.line }]}
            >
              <Text style={[styles.choiceText, { color: on ? t.accentInk : t.ink }]}>{o.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** An on/off setting. It changes at once, without sliding, so nothing moves. */
export function Toggle({ label, value, onChange, hint, disabled }: { label: string; value: boolean; onChange: (v: boolean) => void; hint?: string; disabled?: boolean }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ checked: value, disabled: Boolean(disabled) }}
      onPress={disabled ? undefined : () => onChange(!value)}
      style={[styles.toggle, { backgroundColor: t.surface, borderColor: t.line, opacity: disabled ? 0.55 : 1 }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.label, { color: t.ink }]}>{label}</Text>
        {hint ? <Text style={{ color: t.muted, fontSize: 15, lineHeight: 21 }}>{hint}</Text> : null}
      </View>
      <View style={[styles.pill, { backgroundColor: value ? t.accent : t.ground, borderColor: value ? t.accent : t.line }]}>
        <Text style={{ color: value ? t.accentInk : t.ink, fontSize: 15, fontWeight: '700' }}>{value ? 'On' : 'Off'}</Text>
      </View>
    </Pressable>
  );
}

/** A small text button, for going back or a less important action. */
export function TextButton({ label, onPress, hint, danger }: { label: string; onPress: () => void; hint?: string; danger?: boolean }) {
  const t = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityHint={hint} onPress={onPress} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
      <Text style={{ color: danger ? t.risky.ink : t.accent, fontSize: 16, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

/** Smaller, quieter text, for details under a heading or inside a card. */
export function Small({ children, strong }: { children: ReactNode; strong?: boolean }) {
  const t = useTheme();
  return <Text style={{ color: strong ? t.ink : t.muted, fontSize: 15, lineHeight: 21, fontWeight: strong ? '700' : '400' }}>{children}</Text>;
}

export function Notice({ children, role = 'status' }: { children: ReactNode; role?: 'status' | 'alert' }) {
  const t = useTheme();
  return (
    <View accessibilityLiveRegion="polite" role={role} style={[styles.notice, { backgroundColor: t.surface, borderColor: t.line }]}>
      <Text style={[styles.body, { color: t.ink }]}>{children}</Text>
    </View>
  );
}

/**
 * What just happened, after an action, shown at the foot of the screen so it is in
 * view wherever the action was, and read out by screen readers.
 */
export function Status({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message);
  }, [message]);
  if (!message) return null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <View style={{ flex: 1 }}>
        <Notice>{message}</Notice>
      </View>
      <TextButton label="OK" onPress={onDismiss} hint="Hides this message" />
    </View>
  );
}

export const styles = StyleSheet.create({
  scroll: { flexGrow: 1, padding: 16 },
  column: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: 14 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingHorizontal: 16, paddingVertical: 10 },
  title: { fontSize: 28, fontWeight: '700', lineHeight: 34 },
  heading: { fontSize: 20, fontWeight: '700', lineHeight: 26 },
  body: { fontSize: 17, lineHeight: 25 },
  button: { minHeight: 48, borderRadius: 12, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
  card: { borderRadius: 14, padding: 14, gap: 6 },
  field: { gap: 6 },
  label: { fontSize: 16, fontWeight: '600' },
  input: { minHeight: 48, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, fontSize: 17 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { minHeight: 44, borderWidth: 1, borderRadius: 22, paddingHorizontal: 14, justifyContent: 'center' },
  choiceText: { fontSize: 16, fontWeight: '600' },
  notice: { borderWidth: 1, borderRadius: 12, padding: 12 },
  toggle: { minHeight: 56, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  pill: { minWidth: 52, minHeight: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
});
