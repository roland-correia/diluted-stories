// Career's opportunities (the website's pages/spaces/[space]/[channel].astro and
// OpportunityCard.astro): each opens to show the details, the link and a reminder.

import { useState, type ReactNode } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { timeLeft } from '../../../client/src/opportunities';
import { addToCalendar } from '../files';
import { updateMe, useRecord } from '../learner';
import { useNav } from '../nav';
import { useOpportunities } from '../opportunities';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Button, spoken, T } from '../ui';
import { AREAS, factsOf, finders, iconOf, isIn, isSchoolJob, KIND_LOOK, KINDS, type Area, type Kind, type Opportunity } from '../website';
import { Tile } from './art';
import { bannerOf } from './banners';
import { Chips, Fine, Group, LinkRow } from './cards';
import { Chevron, longDate, openLink, useToast } from './shell';

function Tag({ children, soon }: { children: ReactNode; soon?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ paddingHorizontal: 11, paddingVertical: 3, borderRadius: 999, backgroundColor: soon ? t.okay.bg : t.surface2 }}>
      <T size="xs" w={700} lh={1.4} color={soon ? t.okay.ink : t.ink}>
        {children}
      </T>
    </View>
  );
}

/** Closed, what helps someone decide whether to look; the rest on opening. */
function OpportunityCard({ item }: { item: Opportunity }) {
  const [open, setOpen] = useState(false);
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
        accessibilityLabel={spoken(`${item.title}, ${item.org}, ${item.place}`, KINDS[item.kind], left.text)}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: t.rem }}
      >
        <Tile svg={iconOf(look.icon)} color={back} ink={ink} size={t.rem * 2.8} />
        <View style={{ flex: 1, gap: 4 }}>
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
            <Tag>{KINDS[item.kind]}</Tag>
            <Tag soon={left.soon}>{left.text}</Tag>
          </View>
        </View>
        <View style={{ marginTop: t.rem * 0.5 }}>
          <Chevron open={open} />
        </View>
      </Pressable>
      {open ? (
        <View style={{ gap: t.rem * 0.8, paddingHorizontal: t.rem, paddingBottom: t.rem }}>
          <View style={{ gap: 7 }}>
            {rows.map(([name, value]) => (
              <View key={name} style={{ flexDirection: 'row', gap: 10 }} accessible accessibilityLabel={`${name}: ${value}`}>
                <T size="sm" color={t.muted} lh={1.5} style={{ width: t.rem * 4.6 * t.scale }}>
                  {name}
                </T>
                <T size="sm" lh={1.5} w={name === 'Apply by' ? 700 : 400} style={{ flex: 1 }}>
                  {value}
                </T>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Button label={isSchoolJob(item) ? 'See it on GOV.UK' : 'See it on their site'} hint={`${item.title}, ${item.org}. Opens in your browser`} onPress={() => openLink(item.url)} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
            <Button kind="secondary" label="Remind me" hint={`Adds the deadline for ${item.title} to your calendar`} onPress={remind} style={{ flexGrow: 1, flexBasis: t.rem * 9 }} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

/** Enough to choose from without a wall of cards, as on the website. */
const AT_ONCE = 12;
const areas = (Object.keys(AREAS) as Area[]).filter((id) => id !== 'uk');

/** Where to look, folded away until it is wanted: twelve parts of the UK. */
function Where({ value, onChange }: { value: Area | ''; onChange: (value: Area | '') => void }) {
  const [open, setOpen] = useState(false);
  const t = useTheme();
  const name = value ? AREAS[value] : 'Anywhere';
  return (
    <View style={{ gap: 9 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Where: ${name}`}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: Math.max(48, t.rem * 3), paddingHorizontal: t.rem * 0.9, borderRadius: 14, borderWidth: 1, borderColor: open ? t.accent : t.line, backgroundColor: t.surface }}
      >
        <T size="sm" color={t.muted}>
          Where
        </T>
        <T size="sm" w={600} style={{ flex: 1 }}>
          {name}
        </T>
        <Chevron open={open} />
      </Pressable>
      {open ? (
        <Chips
          label="Where"
          options={[['', 'Anywhere'], ...areas.map((id): [Area, string] => [id, AREAS[id]])]}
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

export function Opportunities() {
  const t = useTheme();
  const nav = useNav();
  const { me } = useRecord();
  const { age, shows } = useSpaces();
  const all = useOpportunities(age);
  const [chosen, setKind] = useState<Kind | ''>('');
  const [most, setMost] = useState(AT_ONCE);
  const kinds = (Object.keys(KINDS) as Kind[]).filter((k) => all.some((o) => o.kind === k));
  const kind = chosen && kinds.includes(chosen) ? chosen : '';
  const area = areas.find((id) => id === me.area) ?? '';
  const matches = all.filter((o) => (!kind || o.kind === kind) && isIn(o, area));
  const checkedOn = all.map((o) => o.checked).sort()[0];
  return (
    <>
      {kinds.length > 1 ? (
        <Chips
          label="Show"
          options={[['', 'All'], ...kinds.map((k): [Kind, string] => [k, KINDS[k]])]}
          value={kind}
          onChange={(id) => {
            setKind(id);
            setMost(AT_ONCE);
          }}
        />
      ) : null}
      <Where
        value={area}
        onChange={(id) => {
          updateMe(({ area: _, ...rest }) => (id ? { ...rest, area: id } : rest));
          setMost(AT_ONCE);
        }}
      />
      {matches.slice(0, most).map((item) => (
        <OpportunityCard key={item.id} item={item} />
      ))}
      {matches.length > most ? <Button kind="secondary" label="Show more" onPress={() => setMost(most + AT_ONCE)} /> : null}
      {matches.length === 0 ? <T color={t.muted}>Nothing open here today.</T> : null}
      <Group title="More">
        {finders.map((finder) => (
          <LinkRow key={finder.name} name={finder.name} url={finder.url} text={finder.text} />
        ))}
      </Group>
      <Fine link={shows('articles') ? 'Check if a job is real' : undefined} onLink={() => nav.push({ name: 'article', id: 'is-this-job-real' })}>
        {`Looked up every day. ${checkedOn ? `Each was last checked where it is posted, on or after ${longDate(checkedOn)}. ` : ''}We leave out any we find on LinkedIn, and nobody pays to be listed.${all.some(isSchoolJob) ? ' School jobs come from Teaching Vacancies on GOV.UK, under the Open Government Licence v3.0.' : ''}`}
      </Fine>
    </>
  );
}
