// Shared building blocks. Nothing here animates, so there is no motion to reduce.

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import { AccessibilityInfo, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type ScrollViewInstance, type TextInputProps, type ViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from './theme';

/**
 * Scrolls the screen, if needed, so a view inside it is fully in view. The view is measured
 * against the screen's content, so it can sit at any depth.
 */
const RevealContext = createContext<((box: ViewInstance) => void) | null>(null);

export function Screen({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  const t = useTheme();
  const scroll = useRef<ScrollViewInstance>(null);
  const content = useRef<ViewInstance>(null);
  const view = useRef({ offset: 0, height: 0 });
  const reveal = useCallback((box: ViewInstance) => {
    if (!content.current) return;
    box.measureLayout(
      content.current,
      (_x, y, _width, boxHeight) => {
        const { offset, height } = view.current;
        if (!height) return;
        // The content sits inside the scroll view's padding; leave the same gap around the view.
        const pad = styles.scroll.padding;
        const top = y + pad;
        const bottom = y + boxHeight + pad * 2;
        // Jumps, never glides: nothing in the app animates.
        if (bottom > offset + height) scroll.current?.scrollTo({ y: Math.min(top, bottom - height), animated: false });
        else if (top < offset) scroll.current?.scrollTo({ y: top, animated: false });
      },
      () => undefined,
    );
  }, []);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.ground }} edges={['top', 'left', 'right', 'bottom']}>
      {/* Keeps the footer, and its messages, above the keyboard. */}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          ref={scroll}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          scrollEventThrottle={32}
          onScroll={(e) => (view.current.offset = e.nativeEvent.contentOffset.y)}
          onLayout={(e) => (view.current.height = e.nativeEvent.layout.height)}
        >
          <RevealContext.Provider value={reveal}>
            <View ref={content} style={styles.column}>
              {children}
            </View>
          </RevealContext.Provider>
        </ScrollView>
        {footer ? (
          <View style={[styles.footer, { borderTopColor: t.line, backgroundColor: t.ground }]}>
            <View style={styles.column}>{footer}</View>
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/**
 * Something that appears after a tap, such as a "Delete? Keep?" choice or a new code:
 * brought fully into view when it appears. Put it anywhere inside a Screen.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const reveal = useContext(RevealContext);
  const box = useRef<ViewInstance>(null);
  // Only when it first appears: growing later, say when something opens inside it, doesn't move the screen.
  const shown = useRef(false);
  return (
    <View
      ref={box}
      style={styles.stack}
      onLayout={() => {
        if (shown.current || !box.current) return;
        shown.current = true;
        reveal?.(box.current);
      }}
    >
      {children}
    </View>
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

/**
 * Runs a press once no text box is being typed in. The press then sees everything typed
 * (iOS can hand over a text box's last letters only when it loses focus) and anything it
 * shows isn't hidden behind the keyboard. Runs at once when no text box has focus.
 * Asks which box has focus rather than whether the keyboard shows: in testing the
 * keyboard was reported hidden while it was up.
 */
function afterKeyboard(run: () => void) {
  // The web has no on-screen keyboard to wait for, and no TextInput.State to ask.
  if (Platform.OS === 'web' || !TextInput.State?.currentlyFocusedInput?.()) return run();
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    sub.remove();
    clearTimeout(timer);
    run();
  };
  const sub = Keyboard.addListener('keyboardDidHide', go);
  const timer = setTimeout(go, 600);
  Keyboard.dismiss();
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
  /** `danger` is for the last press before something is deleted for good. */
  kind?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  hint?: string;
}) {
  const t = useTheme();
  const filled = kind === 'primary' ? { bg: t.accent, ink: t.accentInk } : kind === 'danger' ? { bg: t.risky.ink, ink: t.risky.bg } : null;
  // The press may run after the keyboard has gone: by then this is the newest onPress.
  const latest = useRef(onPress);
  latest.current = onPress;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      aria-disabled={Boolean(disabled)}
      disabled={Boolean(disabled)}
      accessibilityHint={hint}
      onPress={disabled ? undefined : () => afterKeyboard(() => latest.current())}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: filled ? filled.bg : t.surface,
          borderColor: filled ? filled.bg : t.line,
          opacity: disabled ? 0.55 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[styles.buttonText, { color: filled ? filled.ink : t.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, onPress, label, selected, tone }: { children: ReactNode; onPress?: () => void; label?: string; selected?: boolean; tone?: { bg: string; line: string } }) {
  const t = useTheme();
  const style = [
    styles.card,
    { backgroundColor: tone?.bg ?? t.surface, borderColor: selected ? t.accent : tone?.line ?? t.line, borderWidth: selected ? 2 : 1 },
  ];
  // Read out as one item, with its label, when it can't be pressed too.
  if (!onPress) return <View style={style} accessible={Boolean(label)} accessibilityLabel={label}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [style, pressed && { opacity: 0.85 }]}>
      {children}
    </Pressable>
  );
}

/**
 * A labelled text box. Give onSubmit to the last box of a form: Return then
 * does what the form's button does, once the box's last letters are in.
 */
export function Field({ label, onSubmit, ...props }: TextInputProps & { label: string; onSubmit?: () => void }) {
  const t = useTheme();
  const submit = useRef(onSubmit);
  submit.current = onSubmit;
  // The text Return sent. The box reports it again as it lets go, by when the form may have cleared it.
  const sent = useRef<string | null>(null);
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: t.ink }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={t.muted}
        style={[styles.input, { color: t.ink, backgroundColor: t.surface, borderColor: t.line }]}
        {...(onSubmit
          ? {
              returnKeyType: 'go' as const,
              // Return can arrive before the last letters typed have, so take the text from Return itself
              // and submit on the next turn, once the form has it.
              onSubmitEditing: (e: { nativeEvent: { text: string } }) => {
                sent.current = e.nativeEvent.text;
                if (props.onChangeText && e.nativeEvent.text !== props.value) props.onChangeText(e.nativeEvent.text);
                setTimeout(() => submit.current?.(), 0);
              },
            }
          : null)}
        {...props}
        // When the field loses focus, take its text as it stands, in case any change didn't arrive.
        onEndEditing={(e) => {
          const echo = sent.current === e.nativeEvent.text;
          sent.current = null;
          if (!echo && props.onChangeText && e.nativeEvent.text !== props.value) props.onChangeText(e.nativeEvent.text);
          props.onEndEditing?.(e);
        }}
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
              aria-checked={on}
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
      aria-checked={value}
      aria-disabled={Boolean(disabled)}
      disabled={Boolean(disabled)}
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
export function TextButton({ label, onPress, hint, danger, disabled }: { label: string; onPress: () => void; hint?: string; danger?: boolean; disabled?: boolean }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint={hint}
      accessibilityState={{ disabled: Boolean(disabled) }}
      aria-disabled={Boolean(disabled)}
      disabled={Boolean(disabled)}
      onPress={disabled ? undefined : onPress}
      hitSlop={8}
      style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', opacity: disabled ? 0.55 : 1 }}
    >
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
  stack: { gap: 14 },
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
