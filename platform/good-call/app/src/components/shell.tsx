// The frame around the learner's screens, as on the website: the app bar (Good Call,
// points, "Aa"), the tab bar (Home, Search, Profile), the settings, toasts for anything
// earned, bottom sheets, and the footer.

import { longestWord } from '../../../client/src/text-scale';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Keyboard, KeyboardAvoidingView, Linking, Modal, Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { catalogue } from '../content';
import { mix, useSettings, useTheme, type ReadingSettings } from '../theme';
import { BarContext, Button, COLUMN, Inset, Lines, T } from '../ui';
import { useNav } from '../nav';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { SECTIONS } from '../website';
import { Icon, Mark, Star, Wordmark, type IconName } from './art';

// ---------------------------------------------------------------- bottom sheets

/** A sheet that rises from the bottom, over a dimmed screen. Tapping outside closes it. */
export function Sheet({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  return (
    <Modal visible={open} transparent animationType={t.reduced ? 'none' : 'slide'} onRequestClose={onClose} statusBarTranslucent>
      {/* Rises above the keyboard, as pages do (ui.tsx), so a box in it is never covered. */}
      <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'flex-end' }} behavior={Platform.OS === 'web' ? undefined : 'padding'}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(5, 6, 2, 0.55)' }} />
        <View
          accessibilityViewIsModal
          style={{
            backgroundColor: t.ground,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            maxHeight: height * 0.9,
            flexShrink: 1,
            width: '100%',
            maxWidth: COLUMN + 40,
            alignSelf: 'center',
            paddingBottom: insets.bottom + 12,
          }}
        >
          <View style={{ alignItems: 'center', paddingTop: 10 }}>
            <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: t.line }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: t.rem * 1.15, gap: t.rem * 1.1 }} keyboardShouldPersistTaps="handled">
            <Lines>
              <T size="lg" w={700} lh={1.3} header>
                {title}
              </T>
              {children}
            </Lines>
          </ScrollView>
          {footer ? <View style={{ paddingHorizontal: t.rem * 1.15, paddingTop: 8 }}>{footer}</View> : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ---------------------------------------------------------------- reading settings

/** The website's segmented choice: a row of boxes, the chosen one ticked. */
export function Segmented<V extends string>({ legend, hideLegend, options, value, onChange, note }: { legend: string; hideLegend?: boolean; options: [V, string][]; value: V; onChange: (v: V) => void; note?: string }) {
  const t = useTheme();
  return (
    <View style={{ gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel={legend}>
      {hideLegend ? null : <T w={700}>{legend}</T>}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map(([v, label]) => {
          const on = v === value;
          return (
            <Pressable
              key={v}
              accessibilityRole="radio"
              accessibilityLabel={label}
              accessibilityState={{ checked: on }}
              aria-checked={on}
              onPress={() => onChange(v)}
              style={{
                flexGrow: 1,
                minHeight: Math.max(48, t.rem * 3),
                paddingHorizontal: 12,
                borderWidth: 2,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: on ? t.accent : t.line,
                backgroundColor: on ? t.accentSoft : t.surface,
              }}
            >
              <T size="sm" w={on ? 700 : 400} lh={1.3} align="center">
                {on ? '✓ ' : ''}
                {label}
              </T>
            </Pressable>
          );
        })}
      </View>
      {note ? (
        <T size="sm" color={t.muted}>
          {note}
        </T>
      ) : null}
    </View>
  );
}

/** A small arrow: down when closed, up when open. */
export function Chevron({ open }: { open: boolean }) {
  const t = useTheme();
  return <View style={{ width: 11, height: 11, marginRight: 6, marginTop: open ? 6 : -4, borderColor: t.muted, borderRightWidth: 2.5, borderBottomWidth: 2.5, transform: [{ rotate: open ? '225deg' : '45deg' }] }} />;
}

/** "30 December 2026". */
export const longDate = (date: string) => new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** A heading that opens to show what is under it, so a long list starts as a short one. */
export function Fold({ title, count, open, onToggle, children, small }: { title: string; count?: number; open: boolean; onToggle: () => void; children: ReactNode; small?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ borderTopWidth: 1, borderTopColor: t.line }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={count === undefined ? title : `${title}, ${count}`}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={onToggle}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: t.rem * (small ? 3.25 : 3.5), paddingVertical: 6 }}
      >
        {/* What is left beside the count and the arrow. */}
        <Inset less={24 + t.rem * (count === undefined ? 1.2 : 1.2 + 1.4 * t.scale)}>
          <T size={small ? 'base' : 'lg'} w={700} lh={1.3} header style={{ flex: 1 }}>
            {title}
          </T>
        </Inset>
        {count === undefined ? null : (
          <T size="sm" color={t.muted}>
            {count}
          </T>
        )}
        <Chevron open={open} />
      </Pressable>
      {open ? <View style={{ gap: t.rem * (small ? 1.4 : 0.75), paddingTop: 6, paddingBottom: t.rem * 1.4 }}>{children}</View> : null}
    </View>
  );
}

const SettingsContext = createContext<() => void>(() => undefined);
export const useOpenSettings = () => useContext(SettingsContext);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSettings = useCallback(() => setOpen(true), []);
  return (
    <SettingsContext.Provider value={openSettings}>
      {children}
      <ReadingSettingsSheet open={open} onClose={() => setOpen(false)} />
    </SettingsContext.Provider>
  );
}

function ReadingSettingsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { settings, setSetting } = useSettings();
  const voice = useVoiceStatus();
  const [hearing, setHearing] = useState(false);
  // One group open at a time, as on the website.
  const [group, setGroup] = useState('text');
  const fold = (id: string, title: string) => ({ title, small: true, open: group === id, onToggle: () => setGroup(group === id ? '' : id) });
  const set =
    <K extends keyof ReadingSettings>(key: K) =>
    (value: ReadingSettings[K]) =>
      setSetting(key, value);
  const close = () => {
    if (hearing) stopSpeaking();
    setHearing(false);
    onClose();
  };
  useEffect(() => {
    if (voice === 'idle') setHearing(false);
  }, [voice]);
  return (
    <Sheet open={open} onClose={close} title="Settings" footer={<Button label="Done" onPress={close} />}>
      <View>
      <Fold {...fold('text', 'Display')}>
      <Segmented legend="Size" value={settings.size} onChange={set('size')} options={[['sm', 'Smaller'], ['md', 'Default'], ['lg', 'Larger']]} />
      <Segmented legend="Spacing" value={settings.space} onChange={set('space')} options={[['normal', 'Default'], ['roomy', 'Roomy']]} />
      <Segmented legend="Alignment" value={settings.align} onChange={set('align')} options={[['left', 'Left'], ['justify', 'Justified']]} />
      <Segmented legend="Background" value={settings.bg} onChange={set('bg')} options={[['auto', 'Auto'], ['soft', 'Soft'], ['cream', 'Cream'], ['dark', 'Dark']]} />
      </Fold>
      <Fold {...fold('calm', 'Focus')}>
      <Segmented legend="Movement" value={settings.motion} onChange={set('motion')} options={[['gentle', 'Gentle'], ['still', 'Still']]} />
      <Segmented
        legend="Points"
        value={settings.rewards}
        onChange={set('rewards')}
        options={[['show', 'Show'], ['hide', 'Hide']]}
        note="Hides streaks and achievements too. Nothing is lost."
      />
      <Segmented
        legend="Breaks"
        value={settings.breaks}
        onChange={set('breaks')}
        options={[['off', 'Off'], ['15', '15 min'], ['25', '25 min']]}
      />
      </Fold>
      <Fold {...fold('voice', 'Voice')}>
      <Segmented
        legend="Read-aloud voice"
        hideLegend
        value={settings.voice}
        onChange={(v) => {
          stopSpeaking();
          set('voice')(v);
        }}
        options={[['natural', 'Natural'], ['device', 'Device']]}
      />
      <Button
        kind="secondary"
        label={hearing ? 'Stop' : 'Hear it'}
        onPress={() => {
          if (hearing) {
            stopSpeaking();
            setHearing(false);
            return;
          }
          setHearing(true);
          speak([catalogue.sample], settings.voice);
        }}
      />
      </Fold>
      <Fold {...fold('see', 'Sections')}>
      <SectionSwitches />
      </Fold>
      </View>
    </Sheet>
  );
}

/** "Sections": parts of the spaces that can be switched off, as on the website. */
function SectionSwitches() {
  const t = useTheme();
  const { settings, setSetting } = useSettings();
  const off = settings.off.split(' ').filter(Boolean);
  return (
    <View>
      <View style={{ borderWidth: 1, borderColor: t.line, borderRadius: 18, backgroundColor: t.surface }}>
        {SECTIONS.map(({ id, name }, i) => {
          const on = !off.includes(id);
          return (
            <Pressable
              key={id}
              accessibilityRole="switch"
              accessibilityLabel={name}
              accessibilityState={{ checked: on }}
              aria-checked={on}
              onPress={() => setSetting('off', SECTIONS.map((s) => s.id).filter((s) => (s === id ? on : off.includes(s))).join(' '))}
              style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: t.rem, minHeight: Math.max(48, t.rem * 3), paddingVertical: 6, paddingHorizontal: t.rem * 0.9, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}
            >
              <T size="sm" w={600} style={{ flex: 1 }}>
                {name}
              </T>
              <View style={{ width: 48, height: 28, borderRadius: 14, borderWidth: 2, justifyContent: 'center', paddingHorizontal: 3, alignItems: on ? 'flex-end' : 'flex-start', borderColor: on ? t.accent : t.muted, backgroundColor: on ? t.accent : t.surface2 }}>
                <View style={{ width: 17, height: 17, borderRadius: 9, backgroundColor: on ? t.accentInk : t.muted }} />
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ---------------------------------------------------------------- toasts

interface Toast {
  id: number;
  title: string;
  detail: string;
}

const ToastContext = createContext<(title: string, detail: string) => void>(() => undefined);
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [bar, setBar] = useState(0);
  const next = useRef(1);
  const toast = useCallback((title: string, detail: string) => {
    const id = next.current++;
    setToasts((list) => [...list, { id, title, detail }]);
    AccessibilityInfo.announceForAccessibility(`${title}. ${detail}`);
    setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), 4800);
  }, []);
  const insets = useSafeAreaInsets();
  return (
    <ToastContext.Provider value={toast}>
      <BarContext.Provider value={setBar}>{children}</BarContext.Provider>
      <View pointerEvents="none" style={{ position: 'absolute', bottom: Math.max(insets.bottom + 84, bar + 12), left: 12, right: 12, alignItems: 'center', gap: 8 }}>
        {toasts.map((x) => (
          <ToastView key={x.id} toast={x} />
        ))}
      </View>
    </ToastContext.Provider>
  );
}

function ToastView({ toast }: { toast: Toast }) {
  const t = useTheme();
  const words = Math.min(useWindowDimensions().width - 24, 420) - 78;
  const shown = useRef(new Animated.Value(t.reduced ? 1 : 0)).current;
  useEffect(() => {
    if (t.reduced) return;
    Animated.sequence([
      Animated.timing(shown, { toValue: 1, duration: 450, easing: Easing.out(Easing.back(1.4)), useNativeDriver: true }),
      Animated.delay(3750),
      Animated.timing(shown, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [t.reduced, shown]);
  return (
    <Animated.View
      style={{
        opacity: shown,
        transform: [{ translateY: shown.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }, { scale: shown.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }) }],
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        maxWidth: 420,
        width: '100%',
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 18,
        backgroundColor: t.surface,
        borderWidth: 1,
        borderColor: t.line,
        shadowColor: '#000',
        shadowOpacity: 0.18,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 8,
      }}
    >
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: t.goldSoft, alignItems: 'center', justifyContent: 'center' }}>
        <T w={800} color={t.gold}>
          ★
        </T>
      </View>
      <View style={{ flex: 1 }}>
        <T size="sm" w={700} lh={1.3} fit={words}>
          {toast.title}
        </T>
        <T size="xs" color={t.muted} lh={1.4}>
          {toast.detail}
        </T>
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------- the app bar

/** The most the bar's numbers and Aa grow with the phone's text size: they sit in round buttons. */
const BAR_SCALE = 1.4;

function Chip({ children, onPress, label }: { children: ReactNode; onPress: () => void; label: string }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const narrow = width <= 440;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: narrow ? 3 : 5,
        minHeight: 44,
        paddingHorizontal: narrow ? 8 : 12,
        borderRadius: 999,
        backgroundColor: t.surface,
        borderWidth: 1,
        borderColor: t.line,
      }}
    >
      {children}
    </Pressable>
  );
}

/** `ink` is for a bar on a colour of its own, as on Home. */
export function AppBar({ points, onHome, onPoints, extra, ink }: { points: number; onHome: () => void; onPoints: () => void; extra?: ReactNode; ink?: string }) {
  const t = useTheme();
  const openSettings = useOpenSettings();
  const { width } = useWindowDimensions();
  // On narrow phones, or with larger text, the mark stands alone.
  const markOnly = width < 352 || t.settings.size === 'lg' || t.scale > 1.2;
  return (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', paddingHorizontal: t.rem * 1.15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: t.rem * 4 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Good Call home" onPress={onHome} hitSlop={6} style={{ flexShrink: 1, minWidth: 44, minHeight: 44, justifyContent: 'center' }}>
          {markOnly ? <Mark size={30} ink={ink} /> : <Wordmark compact={width < 352} ink={ink} />}
        </Pressable>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {extra}
          <PointsChip points={points} onPress={onPoints} />
          <RoundButton label="Settings" onPress={openSettings} text="Aa" />
        </View>
      </View>
    </View>
  );
}

/** The points so far. Nothing until there are some, or when they are hidden under Aa. */
export function PointsChip({ points, onPress }: { points: number; onPress: () => void }) {
  const t = useTheme();
  if (points === 0 || t.settings.rewards === 'hide') return null;
  return (
    <Chip onPress={onPress} label={`${points} points`}>
      <Star size={18} />
      <T size="sm" w={700} max={BAR_SCALE} color={t.gold} style={{ fontVariant: ['tabular-nums'] }}>
        {points}
      </T>
    </Chip>
  );
}

/** The staff screens' bar: the Good Call name and the reading settings, as on every other screen. */
export function StaffBar() {
  const t = useTheme();
  const openSettings = useOpenSettings();
  const { width } = useWindowDimensions();
  return (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', paddingHorizontal: t.rem * 1.15 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: t.rem * 4 }}>
        <View accessible accessibilityRole="header" accessibilityLabel="Good Call for schools" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 }}>
          <Wordmark compact={width < 352} />
          <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, backgroundColor: t.accentSoft }}>
            <T size="xs" w={700} color={t.accent}>
              Schools
            </T>
          </View>
        </View>
        <RoundButton label="Settings" onPress={openSettings} text="Aa" />
      </View>
    </View>
  );
}

/** A round button: an icon, or short text such as "Aa". `pulse` while Listen gets ready. */
export function RoundButton({
  label,
  onPress,
  icon,
  text,
  pressed,
  disabled,
  size,
  pulse,
}: {
  label: string;
  onPress: () => void;
  icon?: IconName;
  text?: string;
  pressed?: boolean;
  disabled?: boolean;
  size?: number;
  pulse?: boolean;
}) {
  const t = useTheme();
  const d = size ?? Math.max(44, t.rem * 2.75);
  const glow = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!pulse || t.reduced) {
      glow.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 550, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0, duration: 550, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, t.reduced, glow]);
  return (
    <View>
      {pulse ? (
        <Animated.View
          pointerEvents="none"
          style={{ position: 'absolute', inset: -6, borderRadius: d, backgroundColor: t.accent, opacity: glow.interpolate({ inputRange: [0, 1], outputRange: [0, 0.25] }) }}
        />
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: Boolean(disabled), selected: pressed }}
        aria-pressed={pressed}
        disabled={disabled}
        onPress={onPress}
        hitSlop={4}
        style={({ pressed: down }) => ({
          width: d,
          height: d,
          borderRadius: d / 2,
          borderWidth: 1,
          borderColor: pressed ? t.ink : t.line,
          backgroundColor: pressed ? t.ink : t.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.35 : 1,
          transform: [{ scale: down && !disabled && !t.reduced ? 0.93 : 1 }],
        })}
      >
        {icon ? <Icon name={icon} size={d > 50 ? 23 : 20} color={pressed ? t.ground : t.ink} width={2.4} /> : null}
        {text ? (
          <T size="sm" w={700} lh={1} max={BAR_SCALE}>
            {text}
          </T>
        ) : null}
      </Pressable>
    </View>
  );
}

// ---------------------------------------------------------------- the tab bar

export type Tab = 'home' | 'search' | 'profile';

/** True while Android's keyboard is up. There the screen shrinks to sit above it, and would take the tab bar along. */
function useAndroidKeyboard() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const subs = [Keyboard.addListener('keyboardDidShow', () => setUp(true)), Keyboard.addListener('keyboardDidHide', () => setUp(false))];
    return () => subs.forEach((s) => s.remove());
  }, []);
  return up;
}

export function TabBar({ current, onTab }: { current?: Tab; onTab: (tab: Tab) => void }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // The names grow with the phone's text size as far as the longest, Profile, still fits its tab.
  const tabWidth = (Math.min(width - 24, COLUMN) - 16) / 5;
  const labelScale = Math.max(1, tabWidth / (t.rem * 3.1));
  // Where larger reading text leaves too little room, all three shrink together.
  const labelRoom = (label: string) => (tabWidth * longestWord(label)) / longestWord('Search');
  const typing = useAndroidKeyboard();
  const items: { tab: Tab; label: string; icon: IconName }[] = [
    { tab: 'home', label: 'Home', icon: 'home' },
    { tab: 'search', label: 'Search', icon: 'search' },
    { tab: 'profile', label: 'Profile', icon: 'profile' },
  ];
  if (typing) return null;
  return (
    <View
      accessibilityRole="tablist"
      style={{
        borderTopWidth: 1,
        borderTopColor: t.line,
        backgroundColor: t.surface,
        paddingTop: 7,
        paddingBottom: Math.max(7, insets.bottom),
        paddingHorizontal: 12,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 4, width: '100%', maxWidth: COLUMN, alignSelf: 'center' }}>
        {items.map((item) => {
          const on = current === item.tab;
          return (
            <Pressable
              key={item.tab}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: on }}
              aria-selected={on}
              onPress={() => onTab(item.tab)}
              style={{ flex: 1, minHeight: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 2 }}
            >
              <View style={{ width: t.rem * 3.4, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? mix(t.accent, 18, t.surface) : 'transparent' }}>
                <Icon name={item.icon} size={25} color={on ? t.accent : t.muted} width={on ? 2.2 : 1.9} />
              </View>
              <T size="xs" w={600} lh={1.2} lines={1} max={labelScale} fit={labelRoom(item.label)} color={on ? t.accent : t.muted}>
                {item.label}
              </T>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ---------------------------------------------------------------- the footer

export const WEBSITE = 'https://dilutedstories.com/projects/good-call';

/** Opens a page in the browser. */
export const openLink = (url: string) => Linking.openURL(url).catch(() => undefined);

/** The website's footer: About and Journey open here, and the other pages in the browser. */
export function Footer() {
  const t = useTheme();
  const nav = useNav();
  const links: [string, string][] = [
    ['Parents', `${WEBSITE}/parents/`],
    ['Schools', `${WEBSITE}/schools/`],
    ['Accessibility', `${WEBSITE}/accessibility/`],
    ['Privacy', `${WEBSITE}/privacy/`],
    ['Cookies', 'https://dilutedstories.com/cookies/'],
    ['Disclaimer', `${WEBSITE}/disclaimer/`],
  ];
  const link = (label: string, onPress: () => void, hint?: string) => (
    <Pressable key={label} accessibilityRole="link" accessibilityLabel={hint ? `${label}, ${hint}` : label} onPress={onPress} style={{ minHeight: 44, justifyContent: 'center' }}>
      <T size="sm" color={t.muted}>
        {label}
      </T>
    </Pressable>
  );
  return (
    <View style={{ marginTop: t.rem, paddingTop: t.rem, borderTopWidth: 1, borderTopColor: t.line, gap: 6, alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18 }}>
        {link('About', () => nav.push({ name: 'about' }))}
        {link('Journey', () => nav.push({ name: 'journey' }))}
        {links.map(([label, url]) => link(label, () => openLink(url), 'opens in your browser'))}
      </View>
      <T size="sm" color={t.muted} align="center">
        © {new Date().getFullYear()} Good Call, by{' '}
        <T size="sm" color={t.muted} link style={{ textDecorationLine: 'underline' }} onPress={() => openLink('https://dilutedstories.com/')}>
          Diluted Stories
        </T>
      </T>
    </View>
  );
}

// ---------------------------------------------------------------- disclosures

/** The website's <details>: a summary that opens to show more. */
export function Disclosure({ summary, children, open: initial = false }: { summary: string; children: ReactNode; open?: boolean }) {
  const t = useTheme();
  const [open, setOpen] = useState(initial);
  return (
    <View style={{ borderWidth: 1, borderColor: t.line, borderRadius: 18, backgroundColor: t.surface }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ minHeight: t.rem * 3.3, paddingVertical: 11, paddingHorizontal: t.rem, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        {/* What is left beside the arrow. */}
        <Inset less={t.rem * 2 + 31}>
          <T w={700} style={{ flex: 1 }}>
            {summary}
          </T>
        </Inset>
        <Chevron open={open} />
      </Pressable>
      {open ? (
        <View style={{ paddingHorizontal: t.rem, paddingBottom: t.rem, gap: 12 }}>
          <Inset less={t.rem * 2 + 2}>{children}</Inset>
        </View>
      ) : null}
    </View>
  );
}

/** The website's list with a tick before each item, or with `plain` a dot, or with `never` a cross. */
export function Ticks({ items, plain, never }: { items: string[]; plain?: boolean; never?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ gap: 10 }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: 11 }}>
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
            <T w={800} color={never ? t.risky.ink : plain ? t.muted : t.accent}>
              {never ? '×' : plain ? '•' : '✓'}
            </T>
          </View>
          <Inset less={t.rem * 1.9}>
            <T reading style={{ flex: 1 }}>
              {item}
            </T>
          </Inset>
        </View>
      ))}
    </View>
  );
}

/** Where to get help, for modules that can bring things up. */
export function HelpList({ help }: { help: { summary: string; lead: string; services: { name: string; detail: string; url: string }[] } }) {
  const t = useTheme();
  return (
    <Disclosure summary={help.summary}>
      <T reading>{help.lead}</T>
      {help.services.map((service) => (
        <View key={service.name} style={{ gap: 2 }}>
          <Pressable accessibilityRole="link" accessibilityLabel={`${service.name}, opens in your browser`} onPress={() => openLink(service.url)} style={{ minHeight: 32, justifyContent: 'center' }}>
            <T w={600} color={t.accent} style={{ textDecorationLine: 'underline' }}>
              {service.name}
            </T>
          </Pressable>
          <T size="sm" color={t.muted}>
            {service.detail}
          </T>
        </View>
      ))}
    </Disclosure>
  );
}
