// The garage, as on the website (components/Garage.astro and scripts/garage.ts): a car to look
// inside, part by part. Picking a part zooms the car in to it, and its own picture grows out of
// that spot, moves for a few seconds, and rests. What there is to know about it is underneath.

import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, View, type ViewInstance } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Button, Inset, T } from '../ui';
import { ASKED, bayArt, bays, garageSources, HIGH, lamps, partArt, partById, parts, PRICED_ON, SAID, URGENCY, WIDE, type Lamp, type Part } from '../website';
import { Chips, Fine, LinkRow } from './cards';
import { Layers } from './Layers';
import { Disclosure, RoundButton } from './shell';
import { OpenCard, PictureRow } from './steps';

const ZOOM = 5;
const priced = new Date(PRICED_ON).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const nextAfter = (id: string) => parts[(parts.findIndex((part) => part.id === id) + 1) % parts.length];

export function Garage({ part: asked, toTop }: { part?: string; toTop: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const { shows } = useSpaces();
  // A search result opens the garage at that part.
  const first = asked ? partById(asked) : undefined;
  const [bayId, setBay] = useState(first?.bay ?? bays[0].id);
  const [open, setOpen] = useState<string | undefined>(first?.id);
  // The part the car is zooming in to, or away from.
  const [near, setNear] = useState<string | undefined>(first?.id);
  const [playing, setPlaying] = useState(Boolean(first) && !t.reduced);
  const [width, setWidth] = useState(0);
  const [zoom] = useState(() => new Animated.Value(first ? 1 : 0));
  const title = useRef<ViewInstance>(null);
  const bay = bays.find((one) => one.id === bayId)!;
  const part = open ? partById(open) : undefined;

  const run = (to: number, then?: () => void) => {
    if (t.reduced) {
      zoom.setValue(to);
      then?.();
    } else Animated.timing(zoom, { toValue: to, duration: 620, easing: Easing.bezier(0.5, 0, 0.2, 1), useNativeDriver: true }).start(({ finished }) => finished && then?.());
  };
  const pick = (id: string) => {
    const next = partById(id)!;
    // From one part to another, the picture only changes. From the whole car, it zooms.
    const zooms = !open;
    setBay(next.bay);
    setNear(id);
    setOpen(id);
    setPlaying(!t.reduced);
    if (zooms) run(1);
    else zoom.setValue(1);
  };
  const shut = () => {
    setOpen(undefined);
    setPlaying(false);
    run(0, () => setNear(undefined));
  };
  // What was pressed has gone, so a screen reader carries on from the part's name.
  useEffect(() => {
    if (open && title.current && Platform.OS !== 'web') AccessibilityInfo.sendAccessibilityEvent(title.current, 'focus');
  }, [open]);

  const height = (width * HIGH) / WIDE;
  const spot = near ? bay.spots[near] : undefined;
  const at = spot && { x: ((spot[0] - WIDE / 2) * width) / WIDE, y: ((spot[1] - HIGH / 2) * width) / WIDE };
  // The car moves so that the part is in the middle, and grows around it.
  const car = at
    ? [
        { translateX: zoom.interpolate({ inputRange: [0, 1], outputRange: [0, -at.x * ZOOM] }) },
        { translateY: zoom.interpolate({ inputRange: [0, 1], outputRange: [0, -at.y * ZOOM] }) },
        { scale: zoom.interpolate({ inputRange: [0, 1], outputRange: [1, ZOOM] }) },
      ]
    : [];
  const closer = at
    ? [
        { translateX: zoom.interpolate({ inputRange: [0, 1], outputRange: [at.x, 0] }) },
        { translateY: zoom.interpolate({ inputRange: [0, 1], outputRange: [at.y, 0] }) },
        { scale: zoom.interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) },
      ]
    : [];

  return (
    <View style={{ gap: t.rem * 1.1 }}>
      <Chips
        label="Look at the car"
        options={bays.map((one): [string, string] => [one.id, one.name])}
        value={bayId}
        onChange={(id) => {
          zoom.setValue(0);
          setNear(undefined);
          setOpen(undefined);
          setPlaying(false);
          setBay(id);
        }}
      />
      <View onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width))} style={{ width: '100%', aspectRatio: WIDE / HIGH, borderRadius: 24, overflow: 'hidden', backgroundColor: '#2d5265' }}>
        {width > 0 ? (
          <>
            <Animated.View style={{ position: 'absolute', width, height, transform: car }} pointerEvents={open ? 'none' : 'auto'} accessibilityElementsHidden={Boolean(open)} importantForAccessibility={open ? 'no-hide-descendants' : 'auto'} aria-hidden={Boolean(open)}>
              <View accessible role="img" aria-label={bay.looks} style={{ width, height }}>
                <SvgXml xml={`<svg viewBox="0 0 ${WIDE} ${HIGH}" xmlns="http://www.w3.org/2000/svg">${bayArt[bay.id]}</svg>`} width="100%" height="100%" />
              </View>
              {bay.parts.map(({ id, name }) => {
                const [x, y] = bay.spots[id];
                return (
                  <Pressable key={id} accessibilityRole="button" accessibilityLabel={name} testID={`spot-${id}`} onPress={() => pick(id)} style={{ position: 'absolute', left: (x * width) / WIDE - 22, top: (y * width) / WIDE - 22, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#16242c', alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 18, height: 18, borderRadius: 9, borderWidth: 3, borderColor: '#ffffff', backgroundColor: '#0b6788' }} />
                    </View>
                  </Pressable>
                );
              })}
            </Animated.View>
            {near ? (
              <Animated.View accessible role="img" aria-label={partById(near)!.looks} pointerEvents="none" style={{ position: 'absolute', width, height, opacity: zoom.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0, 0, 1] }), transform: closer }}>
                <Layers key={near} layers={partArt[near]} width={width} playing={playing} onDone={() => setPlaying(false)} />
              </Animated.View>
            ) : null}
          </>
        ) : null}
      </View>
      {part ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View ref={title} accessible accessibilityRole="header" accessibilityLabel={part.name} style={{ flex: 1 }}>
              <T size="xl" w={700} lh={1.25}>
                {part.name}
              </T>
            </View>
            {partArt[part.id].some((layer) => layer.move) ? <RoundButton label={playing ? 'Stop' : 'Play'} icon={playing ? 'stop' : 'play'} onPress={() => setPlaying(!playing)} /> : null}
            <RoundButton label="Back to the whole car" icon="close" onPress={shut} />
          </View>
          <About
            key={part.id}
            part={part}
            onNext={() => {
              pick(nextAfter(part.id).id);
              toTop();
            }}
          />
        </>
      ) : (
        <Names parts={bay.parts} onPick={pick} />
      )}
      {shows('games') ? <Button kind="secondary" label="Play Repairs" onPress={() => nav.push({ name: 'game', id: 'repairs' })} /> : null}
      <Disclosure summary="Sources">
        {garageSources.map((source) => (
          <LinkRow key={source.url} name={source.name} url={source.url} />
        ))}
        <Fine>{`Prices are averages for the UK, looked up in ${priced}. Yours depends on the car. The handbook that comes with a car always comes first.`}</Fine>
      </Disclosure>
    </View>
  );
}

/** Every part by its name, for anyone who would sooner read than look. */
function Names({ parts: list, onPick }: { parts: Part[]; onPick: (id: string) => void }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
      {list.map(({ id, name }) => (
        <Pressable key={id} accessibilityRole="button" accessibilityLabel={name} onPress={() => onPick(id)} style={{ maxWidth: '100%', minHeight: Math.max(44, t.rem * 2.75), paddingHorizontal: t.rem * 0.86, borderRadius: 999, borderWidth: 1, justifyContent: 'center', borderColor: t.line, backgroundColor: t.surface }}>
          <Inset less={t.rem * 1.72 + 2}>
            <T size="sm" w={600} lh={1.3}>
              {name}
            </T>
          </Inset>
        </Pressable>
      ))}
    </View>
  );
}

function About({ part, onNext }: { part: Part; onNext: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const { byKey } = useLibrary();
  const practise = part.module ? byKey(part.module) : undefined;
  return (
    <>
      <View style={{ gap: t.rem * 0.9 }}>
        {SAID.filter(({ key }) => part[key]).map(({ key, label }) => (
          <View key={key} accessible accessibilityLabel={`${label}. ${part[key]}`} style={{ gap: 2 }}>
            <T size="sm" w={700} color={t.muted}>
              {label}
            </T>
            <T reading>{part[key]}</T>
          </View>
        ))}
      </View>
      {part.id === 'warnings'
        ? (Object.keys(URGENCY) as Lamp['urgency'][]).map((urgency) => (
            <View key={urgency} style={{ gap: 9 }}>
              <T size="md" w={700} header>
                {URGENCY[urgency].name}
              </T>
              {Object.entries(lamps)
                .filter(([, lamp]) => lamp.urgency === urgency)
                .map(([id, lamp]) => (
                  <PictureRow key={id} art={`lamp-${id}`} term={lamp.name} text={`${lamp.means} ${lamp.act}`} />
                ))}
            </View>
          ))
        : null}
      {part.lamp ? <PictureRow art={`lamp-${part.lamp}`} term="Its light" text={lamps[part.lamp].act} /> : null}
      {part.test ? (
        <View style={{ gap: 10 }}>
          <T size="md" w={700} header>
            {ASKED}
          </T>
          {part.test.map(({ ask, say }) => (
            <OpenCard key={ask} title={ask} label={`${ask} ${say}`}>
              <T reading>{say}</T>
            </OpenCard>
          ))}
        </View>
      ) : null}
      <View style={{ gap: 10 }}>
        <Button label={`Next: ${nextAfter(part.id).name}`} onPress={onNext} />
        {practise?.open ? <Button kind="secondary" label={`Practise: ${practise.name}`} onPress={() => nav.push({ name: 'reader', id: practise.key })} /> : null}
      </View>
    </>
  );
}
