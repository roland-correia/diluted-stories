// The cards that lead somewhere, and the small pieces around them, as on the website
// (components/ModuleCard and ArticleCard.astro, styles/spaces.css).

import { useState, type ReactNode } from 'react';
import { Linking, Pressable, View } from 'react-native';
import type { GroupInfo, ModuleInfo } from '../content-types';
import { useNav } from '../nav';
import { describe, useModuleStates } from '../progress';
import { hue, mix, useTheme } from '../theme';
import { Beside, Inset, spoken, T, useTight } from '../ui';
import { groupArt, iconOf, minutesToRead, moduleIcon, pieces, spaceArt, spaceOf, type Article, type SetId, type Space, type SpaceId } from '../website';
import { Icon, Ring, Tile } from './art';
import { Banner, bannerOf, BannerTop } from './banners';
import { Chevron, openLink } from './shell';

/** A heading and what belongs under it. */
export function Group({ title, children }: { title: string; children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ gap: t.rem * 0.75, marginTop: t.rem * 0.4 }}>
      <T size="lg" w={700} lh={1.3} header>
        {title}
      </T>
      {children}
    </View>
  );
}

/** Small print, which can end with a link. */
export function Fine({ children, link, onLink }: { children: string; link?: string; onLink?: () => void }) {
  const t = useTheme();
  return (
    <View>
      <T size="sm" color={t.muted}>
        {children}
      </T>
      {link && onLink ? (
        <Pressable accessibilityRole="button" accessibilityLabel={link} onPress={onLink} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
          <T size="sm" w={600} color={t.accent} style={{ textDecorationLine: 'underline' }}>
            {link}
          </T>
        </Pressable>
      ) : null}
    </View>
  );
}

/** One choice from many, folded away until it is wanted: the website has a drop-down list here. */
export function Choice<V extends string>({ label, options, value, onChange }: { label: string; options: [V, string][]; value: V; onChange: (value: V) => void }) {
  const [open, setOpen] = useState(false);
  const t = useTheme();
  const tight = useTight();
  const name = options.find(([id]) => id === value)?.[1] ?? '';
  return (
    <View style={{ gap: 9 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${name}`}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: Math.max(48, t.rem * 3), paddingHorizontal: t.rem * 0.9, borderRadius: 14, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}
      >
        {/* One above the other when the line is short. */}
        <View style={{ flex: 1, flexDirection: tight ? 'column' : 'row', gap: tight ? 0 : 10, paddingVertical: tight ? 8 : 0 }}>
          <T size="sm" color={t.muted}>
            {label}
          </T>
          <T size="sm" w={600} style={tight ? undefined : { flex: 1 }}>
            {name}
          </T>
        </View>
        <Chevron open={open} />
      </Pressable>
      {open ? (
        <Chips
          label={label}
          options={options}
          value={value}
          onChange={(id) => {
            onChange(id);
            setOpen(false);
          }}
        />
      ) : null}
    </View>
  );
}

/** Pills that narrow a list. One is always chosen. */
export function Chips<V extends string>({ label, options, value, onChange }: { label: string; options: [V, string][]; value: V; onChange: (value: V) => void }) {
  const t = useTheme();
  return (
    <View accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
      {options.map(([id, name]) => {
        const on = id === value;
        return (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityLabel={name}
            accessibilityState={{ selected: on }}
            aria-pressed={on}
            onPress={() => onChange(id)}
            style={{ maxWidth: '100%', minHeight: Math.max(44, t.rem * 2.75), paddingHorizontal: t.rem * 0.86, borderRadius: 999, borderWidth: 1, justifyContent: 'center', borderColor: on ? t.ink : t.line, backgroundColor: on ? t.ink : t.surface }}
          >
            <Inset less={t.rem * 1.72 + 2}>
              <T size="sm" w={600} lh={1.3} color={on ? t.ground : t.ink}>
                {name}
              </T>
            </Inset>
          </Pressable>
        );
      })}
    </View>
  );
}

export function SpaceTile({ space, size }: { space: Space; size?: number }) {
  const t = useTheme();
  const { c, ink } = hue(t, space.id);
  return <Tile svg={space.icon} color={c} ink={ink} size={size} />;
}

/** A space, on Home: the first thing to choose. */
export function SpaceCard({ space }: { space: Space }) {
  const nav = useNav();
  const finished = [...useModuleStates().values()].filter((s) => s.space === space.id && s.complete).length;
  return <Banner small colours={space.banner} art={spaceArt[space.id]} title={space.name} text={space.blurb} note={finished ? `${finished} finished` : undefined} onPress={() => nav.push({ name: 'space', id: space.id })} />;
}

/** A group of modules, in one card: its banner, then each module as a row. */
export function GroupCard({ group, children, done, total }: { group: GroupInfo; children: ReactNode; done: number; total: number }) {
  const t = useTheme();
  return (
    <View style={{ borderRadius: 24, overflow: 'hidden', backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
      <BannerTop colours={bannerOf(group.space)} art={groupArt[group.id as SetId]} title={group.name} text={done ? `${done} of ${total} finished` : `${total} ${total === 1 ? 'module' : 'modules'}`} />
      {children}
    </View>
  );
}

/** A module, in a list. `where` names its space when it is shown outside it; `row` is one line of a GroupCard. */
export function ModuleCard({ module, where, row }: { module: ModuleInfo; where?: string; row?: boolean }) {
  const t = useTheme();
  const nav = useNav();
  const state = useModuleStates().get(module.key);
  const { c } = hue(t, module.space);
  const said = state ? describe(state) : '';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(module.name, where, module.blurb, said)}
      onPress={() => nav.push({ name: 'reader', id: module.key })}
      style={({ pressed }) => ({ justifyContent: 'center', minHeight: t.rem * 4.5, paddingVertical: t.rem * 0.8, paddingLeft: t.rem * 0.8, paddingRight: t.rem, ...(row ? { borderTopWidth: 1, borderTopColor: t.line, backgroundColor: pressed ? mix(c, 8, t.surface) : t.surface } : { borderRadius: 18, borderWidth: 1, borderColor: pressed ? c : t.line, backgroundColor: t.surface }) })}
    >
      <Beside
        gap={t.rem * 0.9}
        inset={t.rem * 1.8 + 4}
        picture={<Tile svg={moduleIcon(module.group, module.id)} color={mix(c, 18, t.surface)} ink={c} size={t.rem * 2.9} />}
        end={<Ring value={state ? state.answered / state.total : 0} color={c} />}
      >
        {where ? (
          <T size="sm" lh={1.4} w={600} color={c}>
            {where}
          </T>
        ) : null}
        <T size="md" w={700} lh={1.3}>
          {module.name}
        </T>
        <T size="sm" lh={1.4} color={t.muted}>
          {module.blurb}
        </T>
      </Beside>
    </Pressable>
  );
}

/** Somewhere to go, drawn like a module: the openings, in Search. */
export function PlaceCard({ name, text, icon, space, onPress }: { name: string; text: string; icon: string; space: SpaceId; onPress: () => void }) {
  const t = useTheme();
  const { c } = hue(t, space);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(name, text)}
      onPress={onPress}
      style={({ pressed }) => ({ justifyContent: 'center', minHeight: t.rem * 4.5, paddingVertical: t.rem * 0.8, paddingLeft: t.rem * 0.8, paddingRight: t.rem, borderRadius: 18, borderWidth: 1, borderColor: pressed ? c : t.line, backgroundColor: t.surface })}
    >
      <Beside gap={t.rem * 0.9} inset={t.rem * 1.8 + 4} picture={<Tile svg={icon} color={mix(c, 18, t.surface)} ink={c} size={t.rem * 2.9} />}>
        <T size="md" w={700} lh={1.3}>
          {name}
        </T>
        <T size="sm" lh={1.4} color={t.muted}>
          {text}
        </T>
      </Beside>
    </Pressable>
  );
}

/** An article. Its picture is on the colour of `space`, or of the first space it belongs to. */
export function ArticleCard({ article, space = article.spaces[0] }: { article: Article; space?: SpaceId }) {
  const t = useTheme();
  const nav = useNav();
  const minutes = `${minutesToRead(article)} min read`;
  const { back, ink } = bannerOf(space);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(article.title, minutes)}
      onPress={() => nav.push({ name: 'article', id: article.id })}
      style={({ pressed }) => ({ paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 20, borderWidth: 1, borderColor: pressed ? back : t.line, backgroundColor: t.surface, transform: [{ scale: pressed && !t.reduced ? 0.985 : 1 }] })}
    >
      <Beside gap={t.rem * 0.85} inset={t.rem * 2 + 2} picture={<Tile svg={iconOf(article.icon)} color={back} ink={ink} size={t.rem * 3} />}>
        <T size="md" w={700} lh={1.3}>
          {article.title}
        </T>
        <T size="xs" w={600} color={t.muted}>
          {minutes}
        </T>
      </Beside>
    </Pressable>
  );
}

/** A row that leads somewhere, such as what to do if a scam has just happened. */
export function Feature({ title, text, urgent, onPress }: { title: string; text: string; urgent?: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(title, text)}
      onPress={onPress}
      style={({ pressed }) => ({ gap: 3, padding: t.rem, borderRadius: 18, borderWidth: 1, borderColor: pressed ? t.accent : urgent ? t.risky.line : t.line, backgroundColor: urgent ? t.risky.bg : t.surface })}
    >
      <Inset less={t.rem * 2 + 2}>
        <T w={700} lh={1.35} color={urgent ? t.risky.ink : t.ink}>
          {title}
        </T>
        <T size="sm" lh={1.5} color={urgent ? t.risky.ink : t.muted}>
          {text}
        </T>
      </Inset>
    </Pressable>
  );
}

/** A link out to a source, or to somewhere else to look. */
export function LinkRow({ name, url, text }: { name: string; url: string; text?: string }) {
  const t = useTheme();
  return (
    <View>
      <Pressable accessibilityRole="link" accessibilityLabel={`${name}, opens in your browser`} onPress={() => openLink(url)} style={{ minHeight: 44, justifyContent: 'center' }}>
        <T w={600} color={t.accent} lh={1.4} style={{ textDecorationLine: 'underline' }}>
          {name}
        </T>
      </Pressable>
      {text ? (
        <T size="sm" color={t.muted}>
          {text}
        </T>
      ) : null}
    </View>
  );
}

/** A sentence, with any phone number in it kept on one line and ready to call. Goes inside a T. */
export function Words({ text, color }: { text: string; color?: string }) {
  const t = useTheme();
  return pieces(text).map((piece, i) =>
    piece.phone || piece.web ? (
      <T key={i} link w={700} color={color ?? t.accent} onPress={() => Linking.openURL(piece.web ?? `tel:${piece.phone}`).catch(() => undefined)} style={{ textDecorationLine: 'underline' }}>
        {piece.text}
      </T>
    ) : (
      piece.text
    ),
  );
}

export function Bullets({ items, size = 'base' }: { items: string[]; size?: 'base' | 'sm' }) {
  const t = useTheme();
  return (
    <View style={{ gap: 9 }}>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: 10 }}>
          <T size={size} color={t.accent} w={800}>
            •
          </T>
          <Inset less={t.rem * 1.6}>
            <T size={size} reading style={{ flex: 1 }}>
              <Words text={item} />
            </T>
          </Inset>
        </View>
      ))}
    </View>
  );
}

/** A list of short rules or steps, each with its reason, in one card. */
export function TermList({ items }: { items: { title: string; text: string }[] }) {
  const t = useTheme();
  return (
    <View style={{ borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, paddingHorizontal: t.rem }}>
      {items.map((item, i) => (
        <View key={item.title} style={{ gap: 3, paddingVertical: t.rem * 0.8, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
          <Inset less={t.rem * 2 + 2}>
            <T w={700} lh={1.4}>
              {item.title}
            </T>
            <T size="sm" color={t.muted} lh={1.55}>
              {item.text}
            </T>
          </Inset>
        </View>
      ))}
    </View>
  );
}
