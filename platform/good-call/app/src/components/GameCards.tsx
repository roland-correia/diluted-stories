// The cards that lead to a game, as on the website (components/GameCard.astro,
// GameFeature.astro and GameList.astro): on Home, in the Work space, and on the courses
// a game goes with. The caller decides whether the games are shown at all.

import { Pressable, View } from 'react-native';
import { useRecord } from '../learner';
import { useNav } from '../nav';
import { useTheme } from '../theme';
import { T } from '../ui';
import { channels, dayKey, dueSkills, games, gamesFor, LEVELS, type Game } from '../website';
import { Icon } from './art';
import { Footer } from './shell';

export function GameIcon({ svg, colour, size }: { svg: string; colour: string; size?: number }) {
  const t = useTheme();
  const d = size ?? t.rem * 3;
  return (
    <View style={{ width: d, height: d, borderRadius: d * 0.32, backgroundColor: colour, alignItems: 'center', justifyContent: 'center' }}>
      <Icon svg={svg} size={d * 0.57} color="#ffffff" width={1.8} />
    </View>
  );
}

function Card({ title, text, note, icon, colour, strong, onPress }: { title: string; text: string; note?: string; icon: string; colour: string; strong?: boolean; onPress: () => void }) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[/[.?!]$/.test(title) ? title : `${title}.`, text, note ? `${note}.` : ''].filter(Boolean).join(' ')}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.9, padding: t.rem, borderRadius: 20, borderWidth: 1, borderColor: pressed || strong ? t.accent : t.line, backgroundColor: strong ? t.accentSoft : t.surface, opacity: pressed ? 0.85 : 1 })}
    >
      <GameIcon svg={icon} colour={colour} />
      <View style={{ flex: 1, gap: 3 }}>
        <T size="md" w={700} lh={1.3}>
          {title}
        </T>
        <T size="sm" lh={1.5} color={strong ? t.ink : t.muted}>
          {text}
        </T>
        {note ? (
          <T size="xs" w={700} color={t.accent}>
            {note}
          </T>
        ) : null}
      </View>
    </Pressable>
  );
}

function GameCard({ game }: { game: Game }) {
  const nav = useNav();
  const record = useRecord().games;
  const level = record.levels[game.id]?.level;
  const due = dueSkills(record, dayKey(), game.id).length > 0;
  const note = level ? [`Level: ${LEVELS[level]}`, due ? 'something to go over' : ''].filter(Boolean).join(', ') : undefined;
  return <Card title={game.name} text={game.blurb} note={note} icon={game.icon} colour={game.colour} onPress={() => nav.push({ name: 'game', id: game.id })} />;
}

/** The day's mix, as one card. */
export function MixCard() {
  const nav = useNav();
  const done = useRecord().games.mixes.includes(dayKey());
  return <Card strong title="Today's mix" text={done ? "Done for today. There's a new one tomorrow, or play again now." : 'Five short questions from five different games.'} icon={channels.games.icon} colour="#005c4c" onPress={() => nav.push({ name: 'game', id: 'mix' })} />;
}

/** The games that go with a course. */
export function CourseGames({ course }: { course: string }) {
  const t = useTheme();
  const list = gamesFor(course);
  if (!list.length) return null;
  return (
    <View style={{ gap: t.rem * 0.8 }}>
      <T size="lg" w={700} lh={1.2} header>
        Practise with a game
      </T>
      {list.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </View>
  );
}

/** Every game, with the day's mix first and why they work the way they do. */
export function GameList({ onResearch }: { onResearch?: () => void }) {
  const t = useTheme();
  return (
    <>
      <MixCard />
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
      <View style={{ gap: t.rem * 0.8, marginTop: t.rem * 0.4 }}>
        <T size="lg" w={700} lh={1.2} header>
          Why these games
        </T>
        <T reading>
          People get better at what they practise, so each game copies a real task: a kind of test question, or something you would do at work. Every answer is explained, and what you miss comes back until it sticks.
        </T>
        <T reading>There is no ranking, and no clock unless you want one. A good score means you are good at this kind of question. It does not measure how clever you are.</T>
        {onResearch ? (
          <Pressable accessibilityRole="button" accessibilityLabel="What the research says" onPress={onResearch} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
            <T w={600} color={t.accent} style={{ textDecorationLine: 'underline' }}>
              What the research says
            </T>
          </Pressable>
        ) : null}
      </View>
      <Footer />
    </>
  );
}
