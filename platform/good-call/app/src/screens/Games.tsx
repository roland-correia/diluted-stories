// A game, the day's mix or the week's challenge, as on the website (pages/games/[game].astro and
// scripts/games.ts). The questions, the marking, what comes back and every word of the
// explanations are the website's own (apps/good-call/src/lib/games); this draws them.
// How it went is kept on this device only.

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, AppState, Pressable, View, type ScrollViewInstance } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { Bullets, Fine, Group, LinkRow, ModuleCard } from '../components/cards';
import { GameRow } from '../components/GameCards';
import { bannerOf, Hero } from '../components/banners';
import { Film } from '../components/Film';
import { Disclosure, RoundButton, Segmented, useOpenSettings } from '../components/shell';
import { countAnswer, getRecord, saveGames, useRecord } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { useSpaces } from '../spaces';
import { useTheme } from '../theme';
import { Button, COLUMN, Inset, Kicker, Notice, Reveal, Screen, T, Toggle, useRoom, useTight } from '../ui';
import { speak, stopSpeaking, useVoiceStatus } from '../voice';
import { NotForYou, SectionOff } from './Space';
import {
  art,
  challengeOf,
  challengeScore,
  chartValue,
  dayKey,
  describe,
  explain,
  figureSvg,
  finished,
  gameOf,
  howTo,
  isWords,
  LEVELS,
  levelOf,
  levels,
  mixGames,
  mockText,
  Round,
  roundUp,
  setLevel,
  setWords,
  sittings,
  spaceOf,
  spoken,
  wraps,
  type ChoiceQuestion,
  type CheckQuestion,
  type Feedback,
  type Figure,
  type GameId,
  type GameQuestion,
  type Level,
  type OrderQuestion,
  type GamePicture,
  type Play,
  type RotaQuestion,
} from '../website';

type Cell = '' | 'no' | 'yes';

/** What has been chosen so far, for whichever kind of question it is. */
interface Draft {
  choice: number | null;
  rows: number[];
  order: number[];
  cells: Cell[][];
  steps: number;
  helped: boolean;
  /** When the button was pressed while the road was moving, in seconds, and whether it is moving now. */
  presses: number[];
  rolling: boolean;
}
const blank = (q: GameQuestion): Draft => ({ choice: null, rows: [], order: [], cells: q.kind === 'rota' ? q.people.map(() => q.days.map(() => '' as Cell)) : [], steps: 0, helped: false, presses: [], rolling: false });
const dayOf = (cells: Cell[][], person: number) => cells[person].indexOf('yes');

/** One day each, and one person a day. */
function place(cells: Cell[][], person: number, day: number, to: Cell): Cell[][] {
  return cells.map((row, p) => row.map((c, d) => (p === person && d === day ? to : to === 'yes' && c === 'yes' && (p === person || d === day) ? '' : c)));
}

function ready(q: GameQuestion, d: Draft): boolean {
  if (q.kind === 'choice') return d.choice !== null;
  if (q.kind === 'check') return d.rows.length > 0 || q.level === 3;
  if (q.kind === 'order') return d.order.length === q.items.length;
  if (q.kind === 'hazard') return true;
  return q.people.every((_, p) => dayOf(d.cells, p) >= 0);
}

interface Done {
  feedback: Feedback;
  notes: string[];
  last: boolean;
}

/** The game someone is playing, unless it is the mix or the challenge. */
const oneGame = (id: Play) => (id === 'mix' || id === 'challenge' ? undefined : gameOf(id));
/** Whose colour it wears: its game's, and for the challenge this week's. */
const homeOf = (id: Play) => (id === 'challenge' ? gameOf(challengeOf().game) : oneGame(id))?.space ?? 'work';

export function GameScreen({ id }: { id: Play }) {
  const t = useTheme();
  const nav = useNav();
  const openSettings = useOpenSettings();
  const status = useVoiceStatus();
  const record = useRecord().games;
  const round = useRef<Round | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);
  const inTime = useRef(0);
  /** When the road started to move. */
  const began = useRef(0);
  const [phase, setPhase] = useState<'intro' | 'play' | 'end'>('intro');
  const [q, setQ] = useState<GameQuestion | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [left, setLeft] = useState(0);
  const mock = phase !== 'intro' && Boolean(round.current?.mock);
  const running = phase === 'play' && !done && (mock || record.clock);

  useEffect(() => stopSpeaking, []);

  // The clock, when it is on. It waits while the app is in the background.
  useEffect(() => {
    if (!running || !q) return;
    // A practice test has one clock for all of it, which stops while you read the answer.
    if (!round.current?.mock) setLeft(gameOf(q.game).seconds);
    const timer = setInterval(() => {
      if (AppState.currentState === 'background') return;
      setLeft((s) => {
        if (s === 1) AccessibilityInfo.announceForAccessibility("That's the time. Carry on if you like: your answer still counts.");
        return Math.max(0, s - 1);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, q]);

  function start(asMock = false) {
    if (id !== 'mix' && id !== 'challenge' && isWords(id)) setWords(id, wordsOf(gameOf(id).space));
    round.current = new Round(id, getRecord().games, dayKey(), String(Date.now()), new Date(), asMock);
    if (asMock) setLeft(gameOf(id as GameId).mock!.seconds);
    inTime.current = 0;
    next();
  }

  function next() {
    stopSpeaking();
    const question = round.current!.next(getRecord().games);
    setDone(null);
    setQ(question);
    setDraft(question ? blank(question) : null);
    setPhase(question ? 'play' : 'end');
    scroll.current?.scrollTo({ y: 0, animated: false });
    if (question) AccessibilityInfo.announceForAccessibility(`${gameOf(question.game).name}. ${question.ask}`);
  }

  function check(skipped = false) {
    if (!q || !draft || done || !ready(q, draft)) return;
    stopSpeaking();
    const answer = q.kind === 'hazard' ? { presses: draft.presses, skipped } : q.kind === 'choice' ? { choice: draft.choice! } : q.kind === 'check' ? { rows: draft.rows } : q.kind === 'order' ? { order: draft.order } : { days: q.people.map((_, p) => dayOf(draft.cells, p)) };
    const feedback = explain(q, answer);
    const right = feedback.right && !draft.helped;
    if (record.clock && left > 0 && right) inTime.current += 1;
    const marked = round.current!.answer(getRecord().games, right, feedback.call);
    countAnswer();
    saveGames(marked.record);
    const notes = [
      draft.helped && feedback.right ? 'You used a step, so this kind will come back tomorrow.' : '',
      marked.moved ? (right ? `That's three in a row. You're moving up to ${LEVELS[marked.moved]}.` : `Let's take it back to ${LEVELS[marked.moved]} for a while.`) : '',
      marked.back ? 'One more like this will come up before the end.' : '',
    ].filter(Boolean);
    setDone({ feedback, notes, last: round.current!.results.length >= round.current!.length });
    AccessibilityInfo.announceForAccessibility([`${feedback.title}.`, ...feedback.notes].join(' '));
  }

  function listen() {
    if (status !== 'idle') return stopSpeaking();
    if (!q) return;
    const f = done?.feedback;
    const text = f ? [`${f.title}.`, ...f.notes, ...(f.answer ? [`The answer: ${f.answer.option.text ?? describe(f.answer.option.figure!)}.`, f.answer.why] : []), ...f.method, ...done!.notes] : spoken(q);
    void speak([{ clips: null, text }], 'device');
  }

  const { open, shows, wordsOf } = useSpaces();
  const space = homeOf(id);
  const allowed = open.some((s) => s.id === space || (id === 'mix' && s.id === 'money'));
  const back = () => (nav.canGoBack ? nav.back() : nav.open({ name: 'space', id: space, channel: 'games' }));
  const filled = phase === 'play' && round.current ? round.current.results.length / round.current.length : 0;
  const bar = (
    <View style={{ width: '100%', maxWidth: COLUMN + t.rem * 2.3, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: t.rem * 4, paddingHorizontal: t.rem * 1.15 }}>
      <RoundButton label="Back" icon="back" onPress={back} />
      {phase === 'play' ? (
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="How far through"
          accessibilityValue={{ min: 0, max: 100, now: Math.round(filled * 100) }}
          style={{ flex: 1, height: t.rem * 0.55, borderRadius: 99, backgroundColor: t.surface2, overflow: 'hidden' }}
        >
          <View style={{ width: `${Math.round(filled * 100)}%`, height: '100%', borderRadius: 99, backgroundColor: t.accent }} />
        </View>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      {running ? (
        <T size="sm" w={700} accessibilityLabel={left ? (mock ? `${Math.ceil(left / 60)} minutes left` : `${left} seconds left`) : "Time's up"}>
          {left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : "Time's up"}
        </T>
      ) : null}
      {phase === 'play' ? <RoundButton label={status === 'idle' ? 'Listen' : 'Stop listening'} icon={status === 'idle' ? 'play' : 'stop'} pressed={status !== 'idle'} pulse={status === 'preparing'} onPress={listen} /> : null}
      <RoundButton label="Settings" text="Aa" onPress={openSettings} />
    </View>
  );

  if (!allowed || !shows('games')) return <Screen header={bar}>{allowed ? <SectionOff id="games" /> : <NotForYou free={false} />}</Screen>;
  if (phase === 'intro')
    return (
      <Screen key="intro" header={bar} footer={<Button label="Start" onPress={() => start()} />}>
        <Intro id={id} onMock={() => start(true)} />
      </Screen>
    );
  if (phase === 'end' || !q || !draft)
    return (
      <Screen
        key="end"
        header={bar}
        footer={
          <>
            <Button label={mock ? 'Try again' : id === 'stories' ? 'Another story' : 'Play again'} onPress={() => start(mock)} />
            {id === 'challenge' ? <Button kind="secondary" label={`Play ${gameOf(challengeOf().game).name}`} onPress={() => nav.replace({ name: 'game', id: challengeOf().game })} /> : null}
            <Button kind="secondary" label={id === 'challenge' ? 'Back to Home' : 'Choose another game'} onPress={back} />
          </>
        }
      >
        <End id={id} round={round.current!} inTime={record.clock && !mock ? inTime.current : null} late={mock && left <= 0} />
      </Screen>
    );

  const g = gameOf(q.game);
  const main = done ? (done.last ? 'Finish' : 'Next') : q.kind === 'hazard' ? (draft.rolling ? 'Danger' : 'Play') : q.kind === 'check' && q.level === 3 && !draft.rows.length ? 'It all matches' : 'Check';
  const how = howTo(q);
  const change = (part: Partial<Draft>) => setDraft((d) => (d ? { ...d, ...part } : d));
  /** Play, and then Danger. */
  const roll = () => {
    if (draft.rolling) return change({ presses: [...draft.presses, (performance.now() - began.current) / 1000] });
    stopSpeaking();
    began.current = performance.now();
    change({ rolling: true, presses: [] });
  };
  const step = () => {
    if (q.kind !== 'rota') return;
    const s = q.steps[draft.steps];
    AccessibilityInfo.announceForAccessibility(s.why);
    change({ steps: draft.steps + 1, ...(s.person >= 0 ? { helped: true, cells: place(draft.cells, s.person, s.day, 'yes') } : {}) });
  };

  return (
    <Screen
      key="play"
      header={bar}
      scrollRef={scroll}
      footer={
        <>
          {q.kind === 'rota' && !done && draft.steps < q.steps.length ? <Button kind="secondary" label="Show me a step" onPress={step} /> : null}
          {q.kind === 'hazard' && !done && !draft.rolling ? <Button kind="secondary" label="Show me the answer" onPress={() => check(true)} /> : null}
          <Button label={main} disabled={!done && !ready(q, draft)} onPress={done ? next : q.kind === 'hazard' ? roll : () => check()} />
        </>
      }
    >
      <Kicker>{g.name}</Kicker>
      {q.scene?.map((text) => (
        <T key={text} reading>
          {text}
        </T>
      ))}
      {q.table ? <TableView table={q.table} /> : null}
      {q.program ? <Program program={q.program} /> : null}
      {q.chart ? <ChartView chart={q.chart} /> : null}
      {q.chat ? <Talk chat={q.chat} message={q.game !== 'customers'} /> : null}
      {q.picture ? <Picture picture={q.picture} /> : null}
      {q.figures ? <Figures figures={q.figures} /> : null}
      {q.kind === 'rota' ? <Bullets items={q.clues.map((c) => c.text)} /> : null}
      <View style={{ gap: t.rem * 0.65 }}>
        <T size="lg" w={700} lh={1.3} header>
          {q.ask}
        </T>
        {how && !done ? (
          <T size="sm" color={t.muted}>
            {how}
          </T>
        ) : null}
        {q.kind === 'choice' ? <Choices q={q} picked={draft.choice} locked={Boolean(done)} onPick={(choice) => change({ choice })} /> : null}
        {q.kind === 'check' ? <Rows q={q} marked={draft.rows} locked={Boolean(done)} onMark={(rows) => change({ rows })} /> : null}
        {q.kind === 'order' ? <Order q={q} order={draft.order} locked={Boolean(done)} onOrder={(order) => change({ order })} /> : null}
        {q.kind === 'hazard' ? <Film key={q.id} q={q} rolling={draft.rolling && !done} presses={draft.presses} over={Boolean(done)} onPress={roll} onEnd={() => check()} onLeft={() => change({ rolling: false, presses: [] })} /> : null}
        {q.kind === 'rota' ? <Rota q={q} cells={draft.cells} locked={Boolean(done)} onCells={(cells) => change({ cells })} /> : null}
      </View>
      {q.kind === 'rota' && !done
        ? q.steps.slice(0, draft.steps).map((s, i) => (
            <Reveal key={i}>
              <View style={{ padding: t.rem * 0.8, borderRadius: 12, backgroundColor: t.accentSoft }}>
                <T size="sm" lh={1.55}>
                  {s.why}
                </T>
              </View>
            </Reveal>
          ))
        : null}
      {running && left === 0 ? (
        <T size="sm" color={t.muted}>
          That's the time. Carry on if you like: your answer still counts.
        </T>
      ) : null}
      {done ? (
        <Reveal key={q.id}>
          <Explained done={done} />
        </Reveal>
      ) : null}
    </Screen>
  );
}

// ---------------------------------------------------------------- before and after

function Intro({ id, onMock }: { id: Play; onMock: () => void }) {
  const t = useTheme();
  const nav = useNav();
  const { byKey } = useLibrary();
  const record = useRecord().games;
  const game = oneGame(id);
  const space = homeOf(id);
  const look = game ?? sittings[id as 'mix' | 'challenge'];
  const practise = game?.module ? byKey(game.module) : undefined;
  const { week, game: subject } = challengeOf();
  const done = id === 'challenge' ? record.challenges[week] : undefined;
  const { note } = spaceOf(space);
  const { shows } = useSpaces();
  return (
    <>
      <Hero colours={bannerOf(space)} icon={game?.icon} art={game ? undefined : art[id as 'mix' | 'challenge']} title={look.name} text={look.blurb} />
      <T reading>{'earns' in look && t.settings.rewards !== 'hide' ? `${look.why} ${look.earns}` : look.why}</T>
      {id === 'challenge' ? (
        <Group title="This week">
          <GameRow game={gameOf(subject)} />
        </Group>
      ) : null}
      {done ? <Notice>{challengeScore(done)}</Notice> : null}
      {game ? (
        <Segmented
          legend="Level"
          options={levels.map((l) => [String(l), LEVELS[l]] as [string, string])}
          value={String(levelOf(record, game.id))}
          onChange={(l) => saveGames(setLevel(record, game.id, Number(l) as Level))}
          note="It moves up after three right in a row, and down after two misses."
        />
      ) : null}
      <Toggle label="Use a clock" hint="You can carry on if time runs out." value={record.clock} onChange={(clock) => saveGames({ ...record, clock })} />
      {game?.mock ? (
        <View style={{ gap: t.rem * 0.4 }}>
          <Button kind="secondary" label="Mock test" onPress={onMock} />
          <T size="sm" color={t.muted}>
            {mockText(game)}
          </T>
        </View>
      ) : null}
      {id === 'mix' ? (
        <Group title="In today's mix">
          {mixGames(record, dayKey()).map((item) => (
            <GameRow key={item} game={gameOf(item)} />
          ))}
        </Group>
      ) : null}
      <Group title="Tips">
        <Bullets items={look.tips} />
      </Group>
      {game?.garage && shows('garage') ? <Button kind="secondary" label="Open the garage" onPress={() => nav.push({ name: 'space', id: game.space, channel: 'garage' })} /> : null}
      {practise?.open ? (
        <Group title="Module">
          <ModuleCard module={practise} />
        </Group>
      ) : null}
      {game?.sources ? (
        <Disclosure summary="Sources">
          {game.sources.map((source) => (
            <LinkRow key={source.url} name={source.name} url={source.url} />
          ))}
        </Disclosure>
      ) : null}
      {game && note && ['wellbeing', 'money', 'driving', 'business', 'media', 'parenting'].includes(space) ? <Fine>{note}</Fine> : null}
    </>
  );
}

function End({ id, round, inTime, late }: { id: Play; round: Round; inTime: number | null; late: boolean }) {
  const t = useTheme();
  const { character } = useRecord().me;
  const { title, text, strong, again } = useMemo(() => ({ ...roundUp(round.results, id, round.mock, late), ...round.ending }), [round, id, late]);
  useEffect(() => AccessibilityInfo.announceForAccessibility(`${title}. ${text}`), [title, text]);
  return (
    <>
      <Hero celebrate={again.length === 0} colours={bannerOf(homeOf(id))} me={character.cast} title={title} text={text} />
      {id === 'mix' || id === 'challenge' ? <Notice>{t.settings.rewards === 'hide' ? finished[id].text : `${finished[id].text} ${finished[id].earned}`}</Notice> : null}
      {strong.length ? (
        <Group title="Going well">
          <Bullets items={strong} />
        </Group>
      ) : null}
      {again.length ? (
        <Group title={id === 'challenge' || id === 'stories' ? 'To go over' : 'Coming back tomorrow'}>
          <Bullets items={again} />
        </Group>
      ) : null}
      {inTime !== null ? (
        <T size="sm" color={t.muted}>
          Right and inside the time: {inTime} of {round.results.length}.
        </T>
      ) : null}
    </>
  );
}

function Explained({ done: { feedback: f, notes } }: { done: Done }) {
  const t = useTheme();
  const c = t[f.call];
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem, backgroundColor: c.bg }}>
        <View style={{ width: t.rem * 1.75, height: t.rem * 1.75, borderRadius: t.rem, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <T size="sm" w={800} lh={1.2} color={c.bg}>
            {f.call === 'best' ? '✓' : f.call === 'okay' ? '~' : '✕'}
          </T>
        </View>
        <T size="lg" w={700} lh={1.25} color={c.ink} header style={{ flex: 1 }}>
          {f.title}
        </T>
      </View>
      <View style={{ gap: t.rem * 0.8, padding: t.rem }}>
        <Inset less={t.rem * 2 + 2}>
          {f.notes.map((note) => (
            <T key={note} reading>
              {note}
            </T>
          ))}
          {f.answer ? (
            <View style={{ gap: 6 }}>
              <T w={700}>The answer</T>
              {f.answer.option.figure ? <Drawing figure={f.answer.option.figure} size={t.rem * 5.5} /> : <T>{f.answer.option.text}</T>}
              <T reading>{f.answer.why}</T>
            </View>
          ) : null}
          {f.reveal ? (
            <View style={{ gap: 6 }}>
              <T w={700}>{f.reveal.name}</T>
              <Picture picture={f.reveal} />
            </View>
          ) : null}
          {f.method.length ? (
            <View style={{ gap: 6 }}>
              <T w={700}>{f.how}</T>
              <Bullets items={f.method} />
            </View>
          ) : null}
          {f.others.length ? (
            <Disclosure summary={f.others.length > 1 ? 'Why not the others?' : 'Why not the other one?'}>
              {f.others.map((o, i) => (
                <View key={i} style={{ flexDirection: o.figure ? 'row' : 'column', alignItems: o.figure ? 'center' : 'stretch', gap: o.figure ? 12 : 2 }}>
                  {o.figure ? <Drawing figure={o.figure} size={t.rem * 3} /> : <T w={700}>{o.text}</T>}
                  <T reading style={o.figure ? { flex: 1 } : undefined}>
                    {o.why}
                  </T>
                </View>
              ))}
            </Disclosure>
          ) : null}
          <T size="sm" color={t.muted}>
            This practised: {f.skill}
          </T>
          {notes.map((note) => (
            <T key={note} w={700}>
              {note}
            </T>
          ))}
        </Inset>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------- what is asked

function Drawing({ figure, size, color }: { figure: Figure; size?: number; color?: string }) {
  const t = useTheme();
  const ink = color ?? t.ink;
  const xml = useMemo(() => figureSvg(figure, ink), [figure, ink]);
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={describe(figure)} style={size ? { width: size, height: size } : { width: '100%', aspectRatio: 1 }}>
      <SvgXml xml={xml} width="100%" height="100%" />
    </View>
  );
}

/** A road sign, a line on the road or a whole road, in its own colours on any background. */
function Picture({ picture }: { picture: GamePicture }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={picture.says} style={picture.wide ? { width: '100%', maxWidth: 416, aspectRatio: 4 / 3, alignSelf: 'center', borderRadius: 18, overflow: 'hidden' } : { width: '60%', maxWidth: 176, aspectRatio: 1, alignSelf: 'center' }}>
      <SvgXml xml={picture.svg} width="100%" height="100%" />
    </View>
  );
}

function Figures({ figures: { items } }: { figures: { items: Figure[]; grid: boolean } }) {
  const t = useTheme();
  const box = { width: '31%', aspectRatio: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: '3.5%', rowGap: t.rem * 0.6, width: '100%', maxWidth: t.rem * 20, alignSelf: 'center' }}>
      {items.map((f, i) => (
        <View key={i} style={[box, { padding: 5, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }]}>
          <Drawing figure={f} />
        </View>
      ))}
      <View accessible accessibilityLabel="The missing one" style={[box, { borderWidth: 2, borderStyle: 'dashed', borderColor: t.accent }]}>
        <T size="xl" w={700} color={t.accent} lh={1.2}>
          ?
        </T>
      </View>
    </View>
  );
}

/** Bars across, each with its number. A scale that doesn't start at 0 says where it does start. */
function ChartView({ chart }: { chart: NonNullable<GameQuestion['chart']> }) {
  const t = useTheme();
  const small = { size: 'sm', lh: 1.4, color: t.muted } as const;
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, paddingHorizontal: t.rem * 0.9, paddingVertical: 12, gap: t.rem * 0.7 }}>
      <T size="sm" w={700} lh={1.4}>
        {chart.caption}
      </T>
      {chart.bars.map((bar) => (
        <View key={bar.label} accessible accessibilityLabel={`${bar.label}: ${chartValue(chart, bar.value)}`} style={{ gap: 3 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 }}>
            <T lh={1.4}>{bar.label}</T>
            <T lh={1.4} w={700}>
              {chartValue(chart, bar.value)}
            </T>
          </View>
          <View style={{ height: t.rem * 0.9, borderTopRightRadius: 7, borderBottomRightRadius: 7, backgroundColor: t.surface2, overflow: 'hidden' }}>
            <View style={{ width: `${((bar.value - chart.from) / (chart.to - chart.from)) * 100}%`, height: '100%', borderTopRightRadius: 7, borderBottomRightRadius: 7, backgroundColor: t.accent }} />
          </View>
        </View>
      ))}
      <View accessible accessibilityLabel={`The scale goes from ${chart.from} to ${chartValue(chart, chart.to)}`} style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 2, borderTopColor: t.muted, paddingTop: 5, marginTop: -t.rem * 0.35 }}>
        <T {...small}>{String(chart.from)}</T>
        <T {...small}>{chartValue(chart, chart.to)}</T>
      </View>
    </View>
  );
}

function TableView({ table }: { table: NonNullable<GameQuestion['table']> }) {
  const t = useTheme();
  // Too narrow for columns: each row becomes a short list, with the column's name beside each number.
  const tight = useTight();
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, paddingHorizontal: t.rem * 0.9, paddingBottom: 6 }}>
      <T size="sm" w={700} style={{ paddingTop: 12, paddingBottom: 4 }}>
        {table.caption}
      </T>
      {tight ? null : (
        <View style={{ flexDirection: 'row', gap: 10, paddingVertical: 6 }}>
          {table.head.map((cell, i) => (
            <T key={cell} size="sm" color={t.muted} lh={1.4} align={i ? 'right' : 'left'} style={{ flex: i ? 1 : 1.4 }}>
              {cell}
            </T>
          ))}
        </View>
      )}
      {table.rows.map((row) => (
        <View key={row[0]} accessible accessibilityLabel={row.map((cell, i) => (i ? `${table.head[i]}: ${cell}` : cell)).join(', ')} style={{ flexDirection: tight ? 'column' : 'row', gap: tight ? 0 : 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: t.line }}>
          {row.map((cell, i) =>
            tight ? (
              <Inset key={i} less={t.rem * 1.8 + 2}>
                <T w={i ? 400 : 700} lh={1.4}>
                  {i ? `${table.head[i]}: ${cell}` : cell}
                </T>
              </Inset>
            ) : (
              <T key={i} lh={1.4} align={i ? 'right' : 'left'} style={{ flex: i ? 1 : 1.4 }}>
                {cell}
              </T>
            ),
          )}
        </View>
      ))}
    </View>
  );
}

/** Lines to follow in order, each with its number. */
function Program({ program }: { program: NonNullable<GameQuestion['program']> }) {
  const t = useTheme();
  return (
    <View style={{ borderRadius: 18, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, paddingHorizontal: t.rem * 0.9, paddingVertical: 12, gap: 8 }}>
      <T size="sm" w={700}>
        {program.caption}
      </T>
      {program.lines.map((line, i) => (
        <View key={line} accessible accessibilityLabel={`Line ${i + 1}: ${line}`} style={{ flexDirection: 'row', gap: 10 }}>
          <T w={700} color={t.muted} lh={1.45}>
            {i + 1}
          </T>
          <View style={{ flex: 1 }}>
            <Inset less={t.rem * 1.8 + 2 + t.rem + 10}>
              <T lh={1.45}>{line}</T>
            </Inset>
          </View>
        </View>
      ))}
    </View>
  );
}

/** A conversation, or one message with who it is from. */
function Talk({ chat, message }: { chat: NonNullable<GameQuestion['chat']>; message: boolean }) {
  const t = useTheme();
  const room = useRoom();
  const tight = useTight();
  const name = message ? chat.with : chat.with.split(',')[0];
  const dark = t.scheme === 'dark';
  return (
    <View style={{ alignSelf: 'center', width: '100%', maxWidth: t.rem * 24, gap: 8, padding: 12, borderRadius: 24, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }}>
      {chat.lines.map((line, i) => {
        const mine = line.from === 'me';
        return (
          <View
            key={i}
            accessible
            accessibilityLabel={`${mine ? 'You' : name}: ${line.text}`}
            style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: tight ? '94%' : '84%', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 18, borderBottomRightRadius: mine ? 6 : 18, borderBottomLeftRadius: mine ? 18 : 6, backgroundColor: mine ? '#2f6690' : dark ? '#2a3331' : '#e7ebee' }}
          >
            <Inset less={54 + room * 0.06}>
              {message ? (
                <T size="xs" w={800} lh={1.5} color={dark ? '#f2f5f3' : '#16202a'}>
                  {name}
                </T>
              ) : null}
              <T lh={1.4} color={mine ? '#ffffff' : dark ? '#f2f5f3' : '#16202a'}>
                {line.text}
              </T>
            </Inset>
          </View>
        );
      })}
    </View>
  );
}

// ---------------------------------------------------------------- answering

type Tone = 'best' | 'okay' | 'risky';

/** One thing that can be chosen: a radio button or a tick box, coloured once it is marked. */
function Pick({ role, on, locked, tone, tag, label, onPress, tall, children }: { role: 'radio' | 'checkbox'; on: boolean; locked: boolean; tone?: Tone; tag?: string; label: string; onPress: () => void; tall?: boolean; children: (ink: string) => ReactNode }) {
  const t = useTheme();
  const room = useRoom();
  const c = locked && tone ? t[tone] : undefined;
  const d = t.rem * 1.35;
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={tag && locked ? `${label}. ${tag}` : label}
      accessibilityState={{ checked: on, disabled: locked }}
      aria-checked={on}
      disabled={locked}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: tall ? 'column' : 'row',
        gap: tall ? 4 : 13,
        padding: tall ? t.rem * 0.7 : t.rem * 0.95,
        minHeight: t.rem * 3.4,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: c ? c.line : on || pressed ? t.accent : t.line,
        backgroundColor: c ? c.bg : on ? t.accentSoft : t.surface,
        opacity: locked && !c ? 0.6 : 1,
        ...(tall ? { flexGrow: 1, flexBasis: '46%' as const } : {}),
      })}
    >
      <View style={{ width: d, height: d, marginTop: tall ? 0 : 2, borderRadius: role === 'radio' ? d : 6, borderWidth: 2, borderColor: c ? c.ink : on ? t.accent : t.muted, backgroundColor: on && role === 'checkbox' ? (c ? c.ink : t.accent) : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        {on && role === 'radio' ? <View style={{ width: d / 2, height: d / 2, borderRadius: d, backgroundColor: c ? c.ink : t.accent }} /> : null}
        {on && role === 'checkbox' ? (
          <SvgXml xml={`<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="${c ? c.bg : t.accentInk}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`} width={d * 0.8} height={d * 0.8} />
        ) : null}
      </View>
      <View style={tall ? { alignItems: 'center', gap: 6 } : { flex: 1, gap: 4 }}>
        <Inset less={tall ? room * 0.54 + t.rem * 1.4 : t.rem * 3.25 + 17}>
          {children(c ? c.ink : t.ink)}
          {locked && tag ? (
            <T size="sm" w={800} lh={1.4} color={c?.ink} align={tall ? 'center' : undefined}>
              {tag}
            </T>
          ) : null}
        </Inset>
      </View>
    </Pressable>
  );
}

function Choices({ q, picked, locked, onPick }: { q: ChoiceQuestion; picked: number | null; locked: boolean; onPick: (i: number) => void }) {
  const t = useTheme();
  const drawn = Boolean(q.options[0].figure);
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={q.ask} style={drawn ? { flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.65 } : { gap: t.rem * 0.65 }}>
      {q.options.map((o, i) => {
        const on = picked === i;
        const best = o.call === 'best';
        return (
          <Pick
            key={i}
            role="radio"
            tall={drawn}
            on={on}
            locked={locked}
            tone={best ? 'best' : on ? o.call : undefined}
            tag={best ? (on ? 'Your answer: right' : 'The answer') : on ? 'Your answer' : undefined}
            label={o.text ?? describe(o.figure!)}
            onPress={() => onPick(i)}
          >
            {(ink) =>
              o.figure ? (
                <Drawing figure={o.figure} size={t.rem * 5.4} color={ink} />
              ) : (
                <T w={on ? 600 : 400} color={ink} reading>
                  {o.text}
                </T>
              )
            }
          </Pick>
        );
      })}
    </View>
  );
}

/** Checking: a record and its copy, line by line. */
function Rows({ q, marked, locked, onMark }: { q: CheckQuestion; marked: number[]; locked: boolean; onMark: (rows: number[]) => void }) {
  const t = useTheme();
  return (
    <>
      <T size="sm" color={t.muted}>
        The original is above, and the copy is below it.
      </T>
      {q.rows.map((row, i) => {
        const on = marked.includes(i);
        return (
          <Pick
            key={row.label}
            role="checkbox"
            on={on}
            locked={locked}
            tone={row.why ? (on ? 'best' : 'risky') : on ? 'risky' : undefined}
            tag={row.why ? (on ? 'You found it' : 'This one got through') : on ? 'This one matches' : undefined}
            label={`${row.label}. Original: ${row.original}. Copy: ${row.copy}`}
            onPress={() => onMark(on ? marked.filter((m) => m !== i) : [...marked, i])}
          >
            {(ink) => (
              <View style={{ gap: 4 }}>
                <T size="xs" w={700} color={locked ? ink : t.muted}>
                  {row.label}
                </T>
                {[row.original, row.copy].map((value, n) => (
                  <T key={n} w={500} lh={1.5} color={ink} style={{ fontVariant: ['tabular-nums'] }}>
                    {wraps(value)}
                  </T>
                ))}
              </View>
            )}
          </Pick>
        );
      })}
    </>
  );
}

/** Put things in order: each one chosen takes the next free place. */
function Order({ q, order, locked, onOrder }: { q: OrderQuestion; order: number[]; locked: boolean; onOrder: (order: number[]) => void }) {
  const t = useTheme();
  const list = locked ? q.items.map((_, i) => i) : q.shown;
  return (
    <>
      {list.map((item, i) => {
        const at = order.indexOf(item);
        const on = at >= 0;
        const { text, why } = q.items[item];
        const right = order[i] === i;
        const c = locked ? t[right ? 'best' : 'risky'] : undefined;
        const slot = locked ? q.slots[i] : on ? q.slots[at] : '';
        const was = locked && !right ? `You had it as "${q.slots[at]}"` : '';
        return (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityLabel={[slot && `${slot}:`, text, locked ? why : '', was].filter(Boolean).join(' ')}
            accessibilityState={{ selected: on, disabled: locked }}
            aria-pressed={on}
            disabled={locked}
            onPress={() => onOrder(on ? order.filter((o) => o !== item) : [...order, item])}
            style={({ pressed }) => ({ gap: 4, justifyContent: 'center', minHeight: t.rem * 3.4, paddingVertical: t.rem * 0.85, paddingHorizontal: t.rem, borderRadius: 18, borderWidth: 2, borderColor: c ? c.line : on || pressed ? t.accent : t.line, backgroundColor: c ? c.bg : on ? t.accentSoft : t.surface })}
          >
            {slot ? (
              <T size="sm" w={700} color={c ? c.ink : t.accent}>
                {slot}
              </T>
            ) : null}
            <T lh={1.5} color={c?.ink}>
              {text}
            </T>
            {locked ? (
              <T size="sm" lh={1.5} color={c?.ink}>
                {why}
              </T>
            ) : null}
            {was ? (
              <T size="sm" w={800} color={c?.ink}>
                {was}
              </T>
            ) : null}
          </Pressable>
        );
      })}
    </>
  );
}

/** Rota: people down the side, days along the top. */
function Rota({ q, cells, locked, onCells }: { q: RotaQuestion; cells: Cell[][]; locked: boolean; onCells: (cells: Cell[][]) => void }) {
  const t = useTheme();
  // With very large text, a name sits above its row and the days shorten, so nothing is cut off. The day is in each empty square too,
  // as the row of days may have scrolled away.
  const large = t.scale > 1.3;
  const name = t.rem * 2.8;
  const gap = 3;
  return (
    <View style={{ gap, width: '100%', maxWidth: t.rem * 26, alignSelf: 'center', marginTop: 4 }}>
      <View style={{ flexDirection: 'row', gap }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {large ? null : <View style={{ width: name }} />}
        {q.days.map((day) => (
          <T key={day} size={large ? 'xs' : 'sm'} w={700} lh={1.4} align="center" style={{ flex: 1 }}>
            {day.slice(0, large ? 2 : 3)}
          </T>
        ))}
      </View>
      {q.people.map((person, p) => (
        <View key={person} style={{ gap }}>
          {large ? <T w={700}>{person}</T> : null}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap }}>
            {large ? null : (
              <T size="sm" w={700} lh={1.3} style={{ width: name }}>
                {person}
              </T>
            )}
            {q.days.map((day, d) => {
              const chosen = cells[p][d];
              const state: Cell = locked ? (q.solution[p] === d ? 'yes' : '') : chosen;
              const wrong = locked && chosen === 'yes' && state !== 'yes';
              // A day that is taken is out for everybody else.
              const out = !state && (locked || dayOf(cells, p) >= 0 || cells.some((row) => row[d] === 'yes'));
              return (
                <Pressable
                  key={day}
                  accessibilityRole="button"
                  accessibilityLabel={`${person}, ${day}: ${state === 'yes' ? 'works' : state === 'no' ? "can't" : out ? 'taken' : 'not marked'}${wrong ? '. You chose this day' : ''}`}
                  accessibilityState={{ disabled: locked }}
                  disabled={locked}
                  onPress={() => onCells(place(cells, p, d, chosen === '' ? 'no' : chosen === 'no' ? 'yes' : ''))}
                  style={{ flex: 1, height: Math.max(44, t.rem * 2.75), borderRadius: 10, borderWidth: wrong ? 2 : 1, alignItems: 'center', justifyContent: 'center', borderColor: state === 'yes' ? t.accent : wrong ? t.risky.line : t.line, backgroundColor: state === 'yes' ? t.accent : wrong ? t.risky.bg : state === 'no' || out ? t.surface2 : t.surface }}
                >
                  <T size={large && !state && !out ? 'xs' : 'base'} w={large && !state && !out ? 400 : 800} lh={1.2} color={state === 'yes' ? t.accentInk : t.muted}>
                    {state === 'yes' ? '✓' : state === 'no' ? '✕' : out ? '·' : large ? day.slice(0, 2) : ''}
                  </T>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}
