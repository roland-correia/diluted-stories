// One article, as on the website (pages/articles/[article].astro): the point first, then
// the parts, then every source.

import { useEffect } from 'react';
import { View } from 'react-native';
import { ArticleCard, Bullets, Feature, Group, LinkRow, ModuleCard, Words } from '../components/cards';
import { GameCard } from '../components/GameCards';
import { Footer, longDate, RoundButton, useOpenSettings } from '../components/shell';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useSession } from '../session';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Button, COLUMN, Inset, Kicker, Screen, T } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { articles, articlesIn, minutesToRead, type Article } from '../website';
import { NotForYou, SectionOff } from './Space';

export function ArticleScreen({ id }: { id: string }) {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const { profile } = useSession();
  const { byKey } = useLibrary();
  const status = useVoiceStatus();
  const { open, read, shows, gamesOf } = useSpaces();
  useEffect(() => stopSpeaking, []);
  const article = read(articles).find((a) => a.id === id);
  const space = article ? (open.find((s) => s.id === article.spaces[0]) ?? open.find((s) => article.spaces.includes(s.id))) : undefined;
  const bar = (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
      <RoundButton label="Back" icon="back" onPress={() => (nav.canGoBack ? nav.back() : nav.reset({ name: 'tabs', tab: 'home' }))} />
      <RoundButton label="Settings" text="Aa" onPress={openSettings} />
    </View>
  );
  if (!article || !space || !shows('articles')) {
    return <Screen header={bar}>{article && space ? <SectionOff id="articles" /> : <NotForYou free={profile?.mode === 'trial'} />}</Screen>;
  }
  const practise = article.module ? byKey(article.module) : undefined;
  const play = shows('games') ? open.flatMap((s) => gamesOf(s.id)).find((game) => game.id === article.game) : undefined;
  const more = read(articlesIn(space.id))
    .filter((a) => a.id !== article.id)
    .slice(0, 2);

  return (
    <Screen header={bar}>
      <View style={{ gap: t.rem * 0.7 }}>
        <Kicker>{space.name}</Kicker>
        <T size="2xl" w={700} lh={1.2} header>
          {article.title}
        </T>
        <T size="sm" color={t.muted}>
          {minutesToRead(article)} min read. Checked {longDate(article.checked)}.
        </T>
        <View style={{ flexDirection: 'row' }}>
          {/* Articles have no recorded clips, so this is always the device's own voice. */}
          <Button kind="secondary" label={status === 'idle' ? 'Listen' : 'Stop'} onPress={() => (status === 'idle' ? void speak([{ clips: null, text: spoken(article) }], 'device') : stopSpeaking())} />
        </View>
      </View>
      <View style={{ paddingVertical: t.rem, paddingHorizontal: t.rem * 1.05, borderRadius: 18, backgroundColor: t.accentSoft }}>
        <Inset less={t.rem * 2.1}>
          <T size="md" w={500} lh={1.6} reading>
            {article.summary}
          </T>
        </Inset>
      </View>
      {article.parts.map((part) => (
        <View key={part.heading} style={{ gap: t.rem * 0.75, marginTop: t.rem * 0.6 }}>
          <T size="lg" w={700} lh={1.3} header>
            {part.heading}
          </T>
          {part.text?.map((text) => (
            <T key={text} reading>
              <Words text={text} />
            </T>
          ))}
          {part.list ? <Bullets items={part.list} /> : null}
          {part.after ? (
            <T reading>
              <Words text={part.after} />
            </T>
          ) : null}
          {part.dos ? <DoList title="Try this" mark="✓" items={part.dos} tone={t.best} /> : null}
          {part.donts ? <DoList title="Avoid this" mark="×" items={part.donts} tone={t.risky} /> : null}
        </View>
      ))}
      <Group title="Sources">
        <View>
          {article.sources.map((source) => (
            <LinkRow key={source.url} name={source.name} url={source.url} />
          ))}
        </View>
        <T size="sm" color={t.muted}>
          General information, not advice about your situation.
        </T>
      </Group>
      {article.games && shows('games') && open.some((s) => s.id === 'work') ? <Feature title="Games" text="Practice for each kind of test" onPress={() => nav.open({ name: 'space', id: 'work', channel: 'games' })} /> : null}
      {practise?.open || play ? (
        <Group title="Practise">
          {play ? <GameCard game={play} /> : null}
          {practise?.open ? <ModuleCard module={practise} /> : null}
        </Group>
      ) : null}
      {more.length ? (
        <Group title="More">
          {more.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </Group>
      ) : null}
      <Footer />
    </Screen>
  );
}

/** What Listen reads, each line ending as a sentence so the voice pauses. */
const spoken = (article: Article): string[] =>
  [
    article.title,
    article.summary,
    ...article.parts.flatMap((p) => [p.heading, ...(p.text ?? []), ...(p.list ?? []), ...(p.after ? [p.after] : []), ...(p.dos ? ['Try this', ...p.dos] : []), ...(p.donts ? ['Avoid this', ...p.donts] : [])]),
  ].map((text) => (/[.!?"]$/.test(text) ? text : `${text}.`));

function DoList({ title, mark, items, tone }: { title: string; mark: string; items: string[]; tone: { bg: string; ink: string; line: string } }) {
  const t = useTheme();
  return (
    <View style={{ gap: 9, paddingVertical: t.rem * 0.9, paddingHorizontal: t.rem, borderRadius: 18, borderWidth: 1, borderColor: tone.line, backgroundColor: tone.bg }}>
      <T w={700} color={tone.ink} header>
        {title}
      </T>
      {items.map((item) => (
        <View key={item} style={{ flexDirection: 'row', gap: 11 }}>
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
            <T w={800} color={tone.ink}>
              {mark}
            </T>
          </View>
          <Inset less={t.rem * 3.6 + 2}>
            <T color={tone.ink} lh={1.5} style={{ flex: 1 }}>
              {item}
            </T>
          </Inset>
        </View>
      ))}
    </View>
  );
}
