// The cards that lead to a game, as on the website (components/GameCard, GameFeature,
// GameRow and GameList.astro), each in its space's colour.

import { Pressable } from 'react-native';
import { useRecord } from '../learner';
import { useNav } from '../nav';
import { useSpaces } from '../spaces';
import { hue, useTheme } from '../theme';
import { Beside, spoken, T } from '../ui';
import { art, dayKey, dueSkills, LEVELS, mixed, spaceOf, type Game, type SpaceId } from '../website';
import { Tile } from './art';
import { Banner, bannerOf } from './banners';
import { Fine } from './cards';

/** A game, small and not a button: what is in the day's mix or the week's challenge. */
export function GameRow({ game }: { game: Game }) {
  const t = useTheme();
  const { back, ink } = bannerOf(game.space);
  return (
    <Beside gap={t.rem * 0.8} inset={0} space={1} picture={<Tile svg={game.icon} color={back} ink={ink} size={t.rem * 2.6} />}>
      <T w={700} lh={1.35}>
        {game.name}
      </T>
      <T size="sm" lh={1.45} color={t.muted}>
        {game.blurb}
      </T>
    </Beside>
  );
}

/** A game in a list. `where` names its space when it is shown outside it. */
export function GameCard({ game, where }: { game: Game; where?: boolean }) {
  const t = useTheme();
  const nav = useNav();
  const record = useRecord().games;
  const { c } = hue(t, game.space);
  const { back, ink } = bannerOf(game.space);
  const level = record.levels[game.id]?.level;
  const due = dueSkills(record, dayKey(), game.id).length > 0;
  const note = [where ? spaceOf(game.space).name : '', level ? `Level: ${LEVELS[level]}` : '', level && due ? 'something to go over' : ''].filter(Boolean).join(', ');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spoken(game.name, game.blurb, note)}
      onPress={() => nav.push({ name: 'game', id: game.id })}
      style={({ pressed }) => ({ padding: t.rem * 0.9, borderRadius: 20, borderWidth: 1, borderColor: pressed ? c : t.line, backgroundColor: t.surface, transform: [{ scale: pressed && !t.reduced ? 0.985 : 1 }] })}
    >
      <Beside gap={t.rem * 0.9} inset={t.rem * 1.8 + 2} picture={<Tile svg={game.icon} color={back} ink={ink} size={t.rem * 3} />}>
        <T size="md" w={700} lh={1.3}>
          {game.name}
        </T>
        <T size="sm" lh={1.5} color={t.muted}>
          {game.blurb}
        </T>
        {note ? (
          <T size="xs" w={700} color={c}>
            {note}
          </T>
        ) : null}
      </Beside>
    </Pressable>
  );
}

/** A space's games. Career's and Money's start with the day's mix, which is made from both. */
export function GameList({ space, onResearch }: { space: SpaceId; onResearch?: () => void }) {
  const nav = useNav();
  const { gamesOf } = useSpaces();
  const done = useRecord().games.mixes.includes(dayKey());
  return (
    <>
      {mixed.some((game) => game.space === space) ? (
        <Banner small colours={bannerOf(space)} art={art.mix} title="Mix" text={done ? 'Done for today' : 'Five questions on work, money and business'} onPress={() => nav.push({ name: 'game', id: 'mix' })} />
      ) : null}
      {gamesOf(space).map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
      {space === 'work' ? (
        <Fine link={onResearch ? 'What the research says' : undefined} onLink={onResearch}>
          A good score means you are good at this kind of question. It does not measure how clever you are.
        </Fine>
      ) : null}
    </>
  );
}
