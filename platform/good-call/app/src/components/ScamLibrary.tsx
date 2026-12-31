// The scam library, as on the website (components/ScamLibrary.astro and scripts/spaces.ts):
// every entry opens to show how it works, the signs and what to do.

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Inset, T, TextButton } from '../ui';
import { SCAM_GROUPS, SCAM_READERS, scams, SCAMS_CHECKED, scamSources, type Scam, type ScamGroup, type ScamReader } from '../website';
import { Bullets, Choice, Feature, Fine, LinkRow, Words } from './cards';
import { SearchBox } from './SearchBox';
import { Chevron, Fold, longDate } from './shell';

const normal = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
const searchable = new Map(scams.map((s) => [s.id, normal([s.name, s.also ?? '', SCAM_GROUPS[s.group], s.how, ...s.signs, s.act].join(' '))]));

export function ScamLibrary({ scam: opened }: { scam?: string }) {
  const t = useTheme();
  const nav = useNav();
  const { byKey } = useLibrary();
  const { shows } = useSpaces();
  // A search result opens the library at that scam.
  const asked = scams.find((s) => s.id === opened);
  const [query, setQuery] = useState(asked?.name ?? '');
  const [reader, setReader] = useState<ScamReader | ''>('');
  // The groups start folded; searching, or choosing a reader, opens those with a match.
  const [unfolded, setUnfolded] = useState<ScamGroup[]>([]);
  const terms = normal(query).split(' ').filter(Boolean);
  const finding = terms.length > 0 || reader !== '';
  const shown = scams.filter((s) => terms.every((term) => searchable.get(s.id)!.includes(term)) && (!reader || s.readers.includes(reader)));
  const practise = byKey('scams/tricks');
  return (
    <>
      {shows('articles') ? <Feature urgent title="Has it just happened?" text="Call your bank on 159 now" onPress={() => nav.push({ name: 'article', id: 'first-hour-after-a-scam' })} /> : null}
      <SearchBox label="Search the scam library" placeholder="Try parcel" value={query} onChange={setQuery} />
      {/* While searching, the results come straight after the search box. A chosen reader stays on show. */}
      {!terms.length || reader ? <Choice label="For" options={[['', 'Everyone'], ...(Object.keys(SCAM_READERS) as ScamReader[]).map((id): [ScamReader, string] => [id, SCAM_READERS[id]])]} value={reader} onChange={setReader} /> : null}
      <View>
        {(Object.keys(SCAM_GROUPS) as ScamGroup[]).map((group) => {
          const items = shown.filter((s) => s.group === group);
          return items.length ? (
            <Fold key={group} title={SCAM_GROUPS[group]} count={items.length} open={finding || unfolded.includes(group)} onToggle={() => setUnfolded((all) => (all.includes(group) ? all.filter((g) => g !== group) : [...all, group]))}>
              {items.map((scam) => (
                <Entry key={scam.id} scam={scam} open={scam.id === opened} />
              ))}
            </Fold>
          ) : null;
        })}
      </View>
      {shown.length === 0 ? (
        <View accessibilityLiveRegion="polite" style={{ padding: t.rem * 1.2, borderRadius: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, gap: 4 }}>
          <T color={t.muted} align="center">
            Nothing matches. It can still be a scam: if someone wants money, a code or a secret, stop and check another way.
          </T>
          <TextButton
            label="Show all"
            align="center"
            onPress={() => {
              setQuery('');
              setReader('');
            }}
          />
        </View>
      ) : null}
      <Fine link={practise?.open ? 'Practise spotting the tricks' : undefined} onLink={() => nav.push({ name: 'reader', id: 'scams/tricks' })}>
        {`From the official lists we checked on ${longDate(SCAMS_CHECKED)}, starting with Report Fraud's A to Z. New scams appear all the time.`}
      </Fine>
    </>
  );
}

function Entry({ scam, open: initial }: { scam: Scam; open: boolean }) {
  const t = useTheme();
  const [open, setOpen] = useState(initial);
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}>
      <Pressable accessibilityRole="button" accessibilityLabel={scam.also ? `${scam.name}. Also called: ${scam.also}` : scam.name} accessibilityState={{ expanded: open }} aria-expanded={open} onPress={() => setOpen(!open)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingVertical: t.rem * 0.8, paddingHorizontal: t.rem }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Inset less={t.rem * 3.2 + 14}>
            <T w={700} lh={1.35}>
              {scam.name}
            </T>
            {scam.also ? (
              <T size="xs" color={t.muted} lh={1.4}>
                Also called: {scam.also}
              </T>
            ) : null}
          </Inset>
        </View>
        <Chevron open={open} />
      </Pressable>
      {open ? (
        <View style={{ gap: t.rem * 0.6, paddingHorizontal: t.rem, paddingBottom: t.rem }}>
          <Inset less={t.rem * 2 + 2}>
            <T reading>{scam.how}</T>
            <Label>Signs</Label>
            <Bullets items={scam.signs} />
            <Label>What to do</Label>
            <T reading>
              <Words text={scam.act} />
            </T>
            <LinkRow name={scamSources[scam.source].name} url={scamSources[scam.source].url} />
          </Inset>
        </View>
      ) : null}
    </View>
  );
}

function Label({ children }: { children: string }) {
  const t = useTheme();
  return (
    <T size="sm" w={700} color={t.muted} header style={{ marginTop: 4 }}>
      {children}
    </T>
  );
}
