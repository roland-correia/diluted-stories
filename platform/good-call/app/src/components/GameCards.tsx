// The cards that lead to a game, as on the website (components/GameCard, GameFeature and
// GameList.astro). The caller decides whether the games are shown at all.

import { Pressable, View } from 'react-native';
import { useRecord } from '../learner';
import { useNav } from '../nav';
import { hue, mix, useTheme } from '../theme';
import { T } from '../ui';
import { channels, dayKey, dueSkills, games, LEVELS, type Game } from '../website';
import { Tile } from './art';
import { Fine } from './cards';

/** A game's icon: tinted in a list, solid for the mix and at the top of a game. */
export function GameTile({ svg, size, solid }: { svg: string; size?: number; solid?: boolean }) {
  const t = useTheme();
  const { c, ink } = hue(t, 'work');
  return <Tile svg={svg} color={solid ? c : mix(c, 13, t.surface)} ink={solid ? ink : c} size={size ?? t.rem * 3} />;
}

function Card({ title, text, note, icon, strong, onPress }: { title: string; text: string; note?: string; icon: string; strong?: boolean; onPress: () => void }) {
  const t = useTheme();
  const { c } = hue(t, 'work');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[title, text, note].filter(Boolean).join('. ')}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: t.rem * 0.9, padding: t.rem * 0.9, borderRadius: 18, borderWidth: 1, borderColor: pressed ? c : strong ? mix(c, 20, t.line) : t.line, backgroundColor: strong ? mix(c, 9, t.surface) : t.surface })}
    >
      <GameTile svg={icon} solid={strong} />
      <View style={{ flex: 1, gap: 2 }}>
        <T size="md" w={700} lh={1.3}>
          {title}
        </T>
        <T size="sm" lh={1.5} color={strong ? t.ink : t.muted}>
          {text}
        </T>
        {note ? (
          <T size="xs" w={700} color={c}>
            {note}
          </T>
        ) : null}
      </View>
    </Pressable>
  );
}

export function GameCard({ game }: { game: Game }) {
  const nav = useNav();
  const record = useRecord().games;
  const level = record.levels[game.id]?.level;
  const due = dueSkills(record, dayKey(), game.id).length > 0;
  const note = level ? [`Level: ${LEVELS[level]}`, due ? 'something to go over' : ''].filter(Boolean).join(', ') : undefined;
  return <Card title={game.name} text={game.blurb} note={note} icon={game.icon} onPress={() => nav.push({ name: 'game', id: game.id })} />;
}

/** Every game, with the day's mix first. */
export function GameList({ onResearch }: { onResearch?: () => void }) {
  const nav = useNav();
  const done = useRecord().games.mixes.includes(dayKey());
  return (
    <>
      <Card strong title="Mix" text={done ? 'Done for today' : 'Five questions from five games'} icon={channels.games.icon} onPress={() => nav.push({ name: 'game', id: 'mix' })} />
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
      <Fine link={onResearch ? 'What the research says' : undefined} onLink={onResearch}>
        A good score means you are good at this kind of question. It does not measure how clever you are.
      </Fine>
    </>
  );
}
