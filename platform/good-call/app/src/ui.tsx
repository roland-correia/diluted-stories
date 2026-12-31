// Shared building blocks, in the website's look (apps/good-call/src/styles/global.css):
// Lexend, soft-cornered buttons and cards, and text that follows the reading settings.

import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewInstance,
  type ViewStyle,
  useWindowDimensions,
  type LayoutChangeEvent,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LEXEND_HEIGHT, MAX_SCALE, grown, textSize, wholeWords } from '../../client/src/text-scale';
import { useTheme, type Size, type Weight } from './theme';

/** The reading column's width: 34rem, as on the website. */
export const COLUMN = 612;

/** How wide a page's column is inside its margins, for names that must stay whole (`fit`). */
export function useRoom() {
  const t = useTheme();
  const { width } = useWindowDimensions();
  return Math.min(width, COLUMN + t.rem * 2.3) - t.rem * 2.3;
}

/** A line too short for a picture and words side by side: large text on a small phone. */
export function useTight(): boolean {
  const t = useTheme();
  return useRoom() / t.text(t.size('base')).fontSize < 14;
}

/** How wide a line is, once lines are short (useTight): text then shrinks just enough to keep its longest word whole. */
const LineContext = createContext<number | undefined>(undefined);

/** The width of a page's lines, for a page or a sheet. */
export function Lines({ children }: { children: ReactNode }) {
  const room = useRoom();
  return <LineContext.Provider value={useTight() ? room : undefined}>{children}</LineContext.Provider>;
}

/** Something with its own margins, such as a card: its lines are shorter by `less`, both sides together. */
export function Inset({ less, children }: { less: number; children: ReactNode }) {
  const line = useContext(LineContext);
  return <LineContext.Provider value={line && Math.max(60, line - less)}>{children}</LineContext.Provider>;
}

/**
 * A picture beside words, with something after them if need be, as in most lists. When the line is
 * too short, the picture goes above the words, so no word is broken in two. `inset` is the card's
 * own margins, both sides together.
 */
export function Beside({ picture, end, gap, align = 'center', space = 2, inset, children }: { picture?: ReactNode; end?: ReactNode; gap: number; align?: 'center' | 'flex-start'; space?: number; inset: number; children: ReactNode }) {
  if (useTight())
    return (
      <View style={{ gap: gap * 0.7 }}>
        {picture || end ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: picture ? 'space-between' : 'flex-end' }}>
            {picture}
            {end}
          </View>
        ) : null}
        <View style={{ gap: space }}>
          <Inset less={inset}>{children}</Inset>
        </View>
      </View>
    );
  return (
    <View style={{ flexDirection: 'row', alignItems: align, gap }}>
      {picture}
      <View style={{ flex: 1, gap: space }}>{children}</View>
      {end}
    </View>
  );
}

// ---------------------------------------------------------------- text

/**
 * Text in Lexend, sized by the website's type scale and the reader's text size, with
 * its line height and spacing (roomy or not). `reading` text also follows the
 * reader's alignment (left, or justified).
 */
/** The words of a sentence, which can come in pieces: strings, or something that shows its `text` (Words, in cards.tsx). */
const said = (children: ReactNode): string =>
  Children.toArray(children)
    .map((child) => (typeof child === 'string' ? child : isValidElement<{ text?: unknown }>(child) && typeof child.props.text === 'string' ? child.props.text : ''))
    .join(' ');

export function T({
  children,
  size = 'base',
  w = 400,
  color,
  lh,
  align,
  reading,
  header,
  link,
  style,
  lines,
  max = MAX_SCALE,
  fit,
  close,
  selectable,
  ...rest
}: {
  children: ReactNode;
  size?: Size;
  w?: Weight;
  color?: string;
  /** Line height as a multiple of the size; the reading setting's by default. */
  lh?: number;
  align?: TextStyle['textAlign'];
  reading?: boolean;
  /** A heading, for screen readers. */
  header?: boolean;
  /** A link within a sentence. */
  link?: boolean;
  style?: StyleProp<TextStyle>;
  lines?: number;
  /** The most the phone's text size setting may enlarge this. Only for the bars at the top and bottom, where there is no room to grow. */
  max?: number;
  /** For a name: the room it has, in points. It shrinks just enough to keep its longest word whole. */
  fit?: number;
  /** Letters close together, even with roomy spacing: for a large name, which is easy to read already. */
  close?: boolean;
  selectable?: boolean;
  accessibilityLabel?: string;
  accessible?: boolean;
  importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants';
  accessibilityElementsHidden?: boolean;
  nativeID?: string;
  onPress?: () => void;
}) {
  const t = useTheme();
  const ls = close ? -0.012 : t.ls;
  const full = textSize(t.size(size), lh ?? t.lh, Math.min(t.scale, max), Platform.OS === 'android');
  const line = useContext(LineContext);
  const room = fit ?? line;
  const words = room ? said(children) : '';
  const fontSize = room && words.trim() ? wholeWords(full.fontSize, words, room, ls) : full.fontSize;
  const lineHeight = fontSize === full.fontSize ? full.lineHeight : Math.ceil(fontSize * Math.max(lh ?? t.lh, LEXEND_HEIGHT));
  const textAlign = align ?? (reading && t.settings.align === 'justify' ? 'justify' : undefined);
  return (
    <Text
      accessibilityRole={header ? 'header' : link ? 'link' : undefined}
      numberOfLines={lines}
      selectable={selectable}
      allowFontScaling={false}
      style={[
        {
          color: color ?? t.ink,
          fontSize,
          lineHeight,
          letterSpacing: fontSize * ls,
          textAlign,
        },
        t.font(w),
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

// ---------------------------------------------------------------- screens

/**
 * Scrolls the screen, if needed, so a view inside it is fully in view. The view is measured
 * against the screen's content, so it can sit at any depth.
 */
const RevealContext = createContext<((box: ViewInstance) => void) | null>(null);

/** Where a screen says how far up its bottom bar reaches, so messages sit above it at any text size. */
export const BarContext = createContext<(height: number) => void>(() => undefined);

export function Screen({
  children,
  footer,
  header,
  edges = ['top', 'left', 'right', 'bottom'],
  padded = true,
  scrollRef,
  bottom,
  onScrolled,
}: {
  children: ReactNode;
  footer?: ReactNode;
  /** Below everything, as it is, such as the tab bar. */
  bottom?: ReactNode;
  /** Above the scrolling content, such as the app bar. */
  header?: ReactNode;
  edges?: ('top' | 'left' | 'right' | 'bottom')[];
  padded?: boolean;
  scrollRef?: React.RefObject<ScrollViewInstance | null>;
  /** How far down the page has been scrolled, each time it moves. */
  onScrolled?: (y: number) => void;
}) {
  const t = useTheme();
  const own = useRef<ScrollViewInstance>(null);
  const scroll = scrollRef ?? own;
  const content = useRef<ViewInstance>(null);
  const view = useRef({ offset: 0, height: 0 });
  const insets = useSafeAreaInsets();
  const barReaches = useContext(BarContext);
  const below = edges.includes('bottom') ? insets.bottom : 0;
  const measure = (e: LayoutChangeEvent) => barReaches(e.nativeEvent.layout.height + below);
  const reveal = useCallback(
    (box: ViewInstance) => {
      if (!content.current) return;
      box.measureLayout(
        content.current,
        (_x, y, _width, boxHeight) => {
          const { offset, height } = view.current;
          if (!height) return;
          const pad = 18;
          const top = y + pad;
          const bottom = y + boxHeight + pad * 2;
          const animated = !t.reduced;
          if (bottom > offset + height) scroll.current?.scrollTo({ y: Math.min(top, bottom - height), animated });
          else if (top < offset) scroll.current?.scrollTo({ y: top, animated });
        },
        () => undefined,
      );
    },
    [scroll, t.reduced],
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.ground }} edges={edges}>
      {header}
      {/* Keeps the footer, and its messages, above the keyboard. Android 15 and later no longer
          shrink the app for it; where Android still does, there is no overlap and this adds nothing. */}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
        <ScrollView
          ref={scroll}
          contentContainerStyle={[{ flexGrow: 1 }, padded && { paddingHorizontal: t.rem * 1.15, paddingTop: t.rem * 1.1, paddingBottom: t.rem * 2 }]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          scrollEventThrottle={32}
          onScroll={(e) => {
            view.current.offset = e.nativeEvent.contentOffset.y;
            onScrolled?.(view.current.offset);
          }}
          onLayout={(e) => (view.current.height = e.nativeEvent.layout.height)}
        >
          <RevealContext.Provider value={reveal}>
            <View ref={content} style={[styles.column, { gap: t.rem * 1.1, flexGrow: 1 }]}>
              <Lines>{children}</Lines>
            </View>
          </RevealContext.Provider>
        </ScrollView>
        {footer ? (
          <View onLayout={measure} style={[styles.footer, { borderTopColor: t.line, backgroundColor: t.ground, paddingHorizontal: t.rem * 1.15 }]}>
            <View style={[styles.column, { gap: 10 }]}>{footer}</View>
          </View>
        ) : null}
      </KeyboardAvoidingView>
      {bottom ? <View onLayout={measure}>{bottom}</View> : null}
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

/** What a screen reader says for a card: its parts as sentences, "Asking. Just friendly? Not started". */
export const spoken = (...parts: (string | false | null | undefined)[]) =>
  parts.filter((part): part is string => Boolean(part)).reduce((said, part) => (said ? `${said}${/[.?!]$/.test(said) ? '' : '.'} ${part}` : part), '');

export function Title({ children }: { children: ReactNode }) {
  return (
    <T size="2xl" w={700} lh={1.2} header>
      {children}
    </T>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <T size="lg" w={700} lh={1.3} header>
      {children}
    </T>
  );
}

export function Body({ children, muted }: { children: ReactNode; muted?: boolean }) {
  const t = useTheme();
  return (
    <T reading color={muted ? t.muted : t.ink}>
      {children}
    </T>
  );
}

export function Kicker({ children, color }: { children: ReactNode; color?: string }) {
  const t = useTheme();
  return (
    <T size="sm" w={600} color={color ?? t.muted} lh={1.4}>
      {children}
    </T>
  );
}

// ---------------------------------------------------------------- buttons

/**
 * Runs a press once no text box is being typed in. The press then sees everything typed
 * (iOS can hand over a text box's last letters only when it loses focus) and anything it
 * shows isn't hidden behind the keyboard. Runs at once when no text box has focus.
 */
export function afterKeyboard(run: () => void) {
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
  icon,
  style,
}: {
  label: string;
  onPress: () => void;
  /** `secondary` is the website's ghost button. `danger` is for the last press before something is deleted for good. */
  kind?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  hint?: string;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const filled =
    kind === 'primary' ? { bg: t.accent, ink: t.accentInk } : kind === 'danger' ? { bg: t.risky.ink, ink: t.risky.bg } : null;
  // The press may run after the keyboard has gone: by then this is the newest onPress.
  const latest = useRef(onPress);
  latest.current = onPress;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: Boolean(disabled) }}
      aria-disabled={Boolean(disabled)}
      disabled={Boolean(disabled)}
      accessibilityHint={hint}
      onPress={disabled ? undefined : () => afterKeyboard(() => latest.current())}
      style={({ pressed }) => [
        styles.button,
        {
          minHeight: Math.max(48, t.rem * 3.2),
          paddingHorizontal: t.rem * 1.2,
          backgroundColor: filled ? filled.bg : t.surface,
          borderColor: filled ? filled.bg : t.line,
          opacity: disabled ? 0.45 : 1,
          transform: [{ scale: pressed && !disabled && !t.reduced ? 0.97 : 1 }],
        },
        style,
      ]}
    >
      {icon}
      <T w={700} lh={1.3} align="center" color={filled ? filled.ink : t.ink}>
        {label}
      </T>
    </Pressable>
  );
}

/** A small text button, for going back or a less important action. */
export function TextButton({
  label,
  onPress,
  hint,
  danger,
  disabled,
  muted,
  align = 'flex-start',
}: {
  label: string;
  onPress: () => void;
  hint?: string;
  danger?: boolean;
  /** Quieter, for a way out such as "Skip for now". */
  muted?: boolean;
  disabled?: boolean;
  align?: ViewStyle['alignSelf'];
}) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled: Boolean(disabled) }}
      aria-disabled={Boolean(disabled)}
      disabled={Boolean(disabled)}
      onPress={disabled ? undefined : onPress}
      hitSlop={8}
      style={{ minHeight: 48, justifyContent: 'center', alignSelf: align, opacity: disabled ? 0.45 : 1 }}
    >
      <T w={600} color={danger ? t.risky.ink : muted ? t.muted : t.ink} style={{ textDecorationLine: 'underline' }}>
        {label}
      </T>
    </Pressable>
  );
}

// ---------------------------------------------------------------- cards and forms

export function Card({
  children,
  onPress,
  label,
  selected,
  tone,
  style,
}: {
  children: ReactNode;
  onPress?: () => void;
  label?: string;
  selected?: boolean;
  tone?: { bg: string; line: string };
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const look = [
    styles.card,
    { padding: t.rem * 1.1, gap: t.rem * 0.6 },
    { backgroundColor: tone?.bg ?? t.surface, borderColor: selected ? t.accent : (tone?.line ?? t.line), borderWidth: selected ? 2 : 1 },
    style,
  ];
  // Read out as one item, with its label, when it can't be pressed too.
  if (!onPress)
    return (
      <View style={look} accessible={Boolean(label)} accessibilityLabel={label}>
        {children}
      </View>
    );
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [look, pressed && { opacity: 0.85 }]}>
      {children}
    </Pressable>
  );
}

/**
 * A labelled text box. Give onSubmit to the last box of a form: Return then
 * does what the form's button does, once the box's last letters are in.
 */
export function Field({ label, hint, onSubmit, ...props }: TextInputProps & { label: string; hint?: string; onSubmit?: () => void }) {
  const t = useTheme();
  const submit = useRef(onSubmit);
  submit.current = onSubmit;
  // The text Return sent. The box reports it again as it lets go, by when the form may have cleared it.
  const sent = useRef<string | null>(null);
  return (
    <View style={styles.field}>
      <T w={600}>{label}</T>
      {hint ? (
        <T size="sm" color={t.muted}>
          {hint}
        </T>
      ) : null}
      <TextInput
        keyboardAppearance={t.scheme}
        accessibilityLabel={label}
        accessibilityHint={hint}
        placeholderTextColor={t.muted}
        allowFontScaling={false}
        style={[
          styles.input,
          t.font(400),
          { color: t.ink, backgroundColor: t.surface, borderColor: t.line, fontSize: grown(t.size('base'), t.scale), minHeight: Math.max(48, t.rem * 3) },
        ]}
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

/** A row of choices, one picked (radio buttons), in the website's segmented style. */
export function Choice<V extends string>({
  label,
  options,
  value,
  onChange,
  hideLabel,
}: {
  label: string;
  options: { value: V; label: string }[];
  value: V | null;
  onChange: (v: V) => void;
  hideLabel?: boolean;
}) {
  const t = useTheme();
  return (
    <View style={styles.field} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {hideLabel ? null : <T w={600}>{label}</T>}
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
              style={[styles.choice, { minHeight: Math.max(48, t.rem * 3), backgroundColor: on ? t.accentSoft : t.surface, borderColor: on ? t.accent : t.line }]}
            >
              <T size="sm" w={on ? 700 : 400} lh={1.3} align="center">
                {on ? '✓ ' : ''}
                {o.label}
              </T>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/** An on/off setting. */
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
      style={[styles.toggle, { backgroundColor: t.surface, borderColor: t.line, opacity: disabled ? 0.45 : 1 }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <T w={600}>{label}</T>
        {hint ? (
          <T size="sm" color={t.muted}>
            {hint}
          </T>
        ) : null}
      </View>
      <View style={[styles.pill, { backgroundColor: value ? t.accent : t.ground, borderColor: value ? t.accent : t.line }]}>
        <T size="sm" w={700} color={value ? t.accentInk : t.ink}>
          {value ? 'On' : 'Off'}
        </T>
      </View>
    </Pressable>
  );
}

/** Smaller, quieter text, for details under a heading or inside a card. */
export function Small({ children, strong }: { children: ReactNode; strong?: boolean }) {
  const t = useTheme();
  return (
    <T size="sm" w={strong ? 700 : 400} color={strong ? t.ink : t.muted}>
      {children}
    </T>
  );
}

/** A short message: the website's notice, in its gentle amber. */
export function Notice({ children, role = 'status' }: { children: ReactNode; role?: 'status' | 'alert' }) {
  const t = useTheme();
  return (
    <View accessibilityLiveRegion="polite" role={role} style={[styles.notice, { backgroundColor: t.okay.bg, borderColor: t.okay.line }]}>
      <T size="sm" lh={1.55} color={t.okay.ink}>
        {children}
      </T>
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
  stack: { gap: 14 },
  column: { width: '100%', maxWidth: COLUMN, alignSelf: 'center' },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingVertical: 10 },
  button: { borderRadius: 18, borderWidth: 2, paddingVertical: 8, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  card: { borderRadius: 24 },
  field: { gap: 6 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  choice: { flexGrow: 1, borderWidth: 2, borderRadius: 12, paddingHorizontal: 12, justifyContent: 'center' },
  notice: { borderWidth: 1, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 15 },
  toggle: { minHeight: 56, borderWidth: 1, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  pill: { minWidth: 52, minHeight: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
});
