// Career's opportunities (the website's pages/spaces/[space]/[channel].astro and
// OpportunityCard.astro): each opens to show the details, the link and a reminder.

import { useDeferredValue, useMemo, useState, type ReactNode } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { timeLeft } from '../../../client/src/opportunities';
import { addToCalendar } from '../files';
import { updateMe, useRecord } from '../learner';
import { useNav } from '../nav';
import { useOpportunities } from '../opportunities';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Beside, Button, Inset, spoken, T, useTight } from '../ui';
import { AREAS, AT_ONCE, factsOf, finders, howMany, iconOf, isOnGovUk, KIND_LOOK, KINDS, matching, servicesIn, tagOf, WORKS, worksIn, type Area, type Kind, type Opportunity, type Work } from '../website';
import { Tile } from './art';
import { bannerOf } from './banners';
import { Chips, Choice, Fine, Group, LinkRow } from './cards';
import { SearchBox } from './SearchBox';
import { Chevron, longDate, openLink, useToast } from './shell';

function Tag({ children, soon }: { children: ReactNode; soon?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ maxWidth: '100%', paddingHorizontal: 11, paddingVertical: 3, borderRadius: 999, backgroundColor: soon ? t.okay.bg : t.surface2 }}>
      <Inset less={22}>
        <T size="xs" w={700} lh={1.4} color={soon ? t.okay.ink : t.ink}>
          {children}
        </T>
      </Inset>
    </View>
  );
}

/** Closed, what helps someone decide whether to look; the rest on opening. */
function OpportunityCard({ item, start }: { item: Opportunity; start: boolean }) {
  const [open, setOpen] = useState(start);
  const tight = useTight();
  const t = useTheme();
  const toast = useToast();
  const left = timeLeft(item);
  const look = KIND_LOOK[item.kind];
  const { back, ink } = bannerOf(look.colour);
  const notOpen = item.opens && Date.parse(item.opens) > Date.now();
  const rows: [string, string][] = [
    ...factsOf(item),
    ...(notOpen ? ([['Opens', new Date(item.opens!).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })]] as [string, string][]) : []),
    ['Apply by', item.deadline],
  ];

  async function remind() {
    const closes = new Date(item.closes);
    // Two days before the deadline at 6pm, or an hour from now if that has gone, as on the website.
    let start = new Date(closes.getFullYear(), closes.getMonth(), closes.getDate() - 2, 18, 0, 0);
    if (start.getTime() < Date.now() + 30 * 60_000) start = new Date(Date.now() + 60 * 60_000);
    try {
      const given = await addToCalendar({ title: `Apply: ${item.title}, ${item.org}`, start, minutes: 30, description: `Closes: ${item.deadline}`, url: item.url }, 'good-call-deadline.ics');
      if (given && Platform.OS === 'web') toast('Reminder ready', 'Open the file to add it to your calendar.');
    } catch {
      toast("That didn't work", 'Try again in a moment.');
    }
  }

  return (
    <View style={{ borderRadius: 20, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={spoken(`${item.title}, ${item.org}, ${item.place}`, tagOf(item), left.text)}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ padding: t.rem }}
      >
        <Beside
          gap={12}
          inset={t.rem * 2 + 2}
          align="flex-start"
          space={4}
          picture={<Tile svg={iconOf(look.icon)} color={back} ink={ink} size={t.rem * 2.8} />}
          end={
            <View style={{ marginTop: t.rem * 0.5 }}>
              <Chevron open={open} />
            </View>
          }
        >
          <T size="md" w={700} lh={1.3}>
            {item.title}
          </T>
          <T size="sm" color={t.muted}>
            {item.org}
          </T>
          <T size="sm" color={t.muted}>
            {item.place}
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 6 }}>
            <Tag>{tagOf(item)}</Tag>
            <Tag soon={left.soon}>{left.text}</Tag>
          </View>
        </Beside>
      </Pressable>
      {open ? (
        <View style={{ gap: t.rem * 0.8, paddingHorizontal: t.rem, paddingBottom: t.rem }}>
          <View style={{ gap: 7 }}>
            {rows.map(([name, value]) => (
              <View key={name} style={{ flexDirection: tight ? 'column' : 'row', gap: tight ? 0 : 10 }} accessible accessibilityLabel={`${name}: ${value}`}>
                <T size="sm" color={t.muted} lh={1.5} style={tight ? undefined : { width: t.rem * 4.6 * t.scale }}>
                  {name}
                </T>
                <T size="sm" lh={1.5} w={name === 'Apply by' ? 700 : 400} style={tight ? undefined : { flex: 1 }}>
                  {value}
                </T>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label={isOnGovUk(item) ? 'See it on GOV.UK' : 'See it on their site'} hint={`${item.title}, ${item.org}. Opens in your browser`} onPress={() => openLink(item.url)} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
            <Button kind="secondary" label="Remind me" hint={`Adds the deadline for ${item.title} to your calendar`} onPress={remind} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const areas = (Object.keys(AREAS) as Area[]).filter((id) => id !== 'uk');

/** `opening` is the one someone tapped on Home: it comes first, already open. */
export function Opportunities({ opening }: { opening?: string }) {
  const t = useTheme();
  const nav = useNav();
  const { me } = useRecord();
  const { age, shows } = useSpaces();
  const all = useOpportunities(age);
  const [words, setWords] = useState('');
  const [chosen, setKind] = useState<Kind | ''>('');
  const [chosenWork, setWork] = useState<Work | ''>('');
  const [most, setMost] = useState(AT_ONCE);
  // Until they choose what to see: then the list is in its own order again.
  const [first, setFirst] = useState(opening);
  const kinds = useMemo(() => (Object.keys(KINDS) as Kind[]).filter((k) => all.some((o) => o.kind === k)), [all]);
  const works = useMemo(() => worksIn(all), [all]);
  const checkedOn = useMemo(() => all.map((o) => o.checked).sort()[0], [all]);
  const kind = chosen && kinds.includes(chosen) ? chosen : '';
  const work = chosenWork && works.includes(chosenWork) ? chosenWork : '';
  const area = areas.find((id) => id === me.area) ?? '';
  // Typing stays quick with a long list: the cards catch up with the words.
  const typed = useDeferredValue(words);
  const matches = useMemo(() => {
    const wanted = all.find((o) => o.id === first);
    return [...(wanted ? [wanted] : []), ...matching(all, { words: typed, kind, area, work }, age).filter((o) => o !== wanted)];
  }, [all, first, typed, kind, area, work, age]);
  /** They chose what to see, so the list starts again in its own order. */
  const again = () => {
    setFirst(undefined);
    setMost(AT_ONCE);
  };
  return (
    <>
      <SearchBox
        label="Search openings"
        placeholder="Job, place or employer"
        value={words}
        onChange={(text) => {
          setWords(text);
          again();
        }}
      />
      {kinds.length > 1 ? (
        <Chips
          label="Show"
          options={[['', 'All'], ...kinds.map((k): [Kind, string] => [k, KINDS[k]])]}
          value={kind}
          onChange={(id) => {
            setKind(id);
            again();
          }}
        />
      ) : null}
      <View style={{ gap: t.rem * 0.6 }}>
        <Choice
          label="Where"
          options={[['', 'Anywhere'], ...areas.map((id): [Area, string] => [id, AREAS[id]])]}
          value={area}
          onChange={(id) => {
            updateMe(({ area: _, ...rest }) => (id ? { ...rest, area: id } : rest));
            again();
          }}
        />
        <Choice
          label="Work"
          options={[['', 'Any kind'], ...works.map((id): [Work, string] => [id, WORKS[id]])]}
          value={work}
          onChange={(id) => {
            setWork(id);
            again();
          }}
        />
      </View>
      <View accessibilityLiveRegion="polite">
        <T size="sm" w={700}>
          {howMany(matches.length)}
        </T>
      </View>
      {matches.slice(0, most).map((item) => (
        <OpportunityCard key={item.id} item={item} start={item.id === first} />
      ))}
      {matches.length > most ? <Button kind="secondary" label="Show more" onPress={() => setMost(most + AT_ONCE)} /> : null}
      {matches.length === 0 ? <T color={t.muted}>Nothing like that is open today. Try fewer words, or another place.</T> : null}
      <Group title="More">
        {finders.map((finder) => (
          <LinkRow key={finder.name} name={finder.name} url={finder.url} text={finder.text} />
        ))}
      </Group>
      <Fine link={shows('articles') ? 'Check if a job is real' : undefined} onLink={() => nav.push({ name: 'article', id: 'is-this-job-real' })}>
        {`Looked up four times a day. ${checkedOn ? `Each was last checked where it is posted, on or after ${longDate(checkedOn)}. ` : ''}We leave out any we find on LinkedIn, and nobody pays to be listed.${servicesIn(all).map(({ what, name }) => ` ${what} come from ${name} on GOV.UK, under the Open Government Licence v3.0.`).join('')}`}
      </Fine>
    </>
  );
}
