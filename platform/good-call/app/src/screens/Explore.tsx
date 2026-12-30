// Explore, as on the website: search every course (its name, topics and questions),
// browse by topic, and the courses saved with the bookmark.

import { columnsIn, grown } from '../../../client/src/text-scale';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Book, useCourseStates } from '../components/books';
import { Icon } from '../components/art';
import { LibraryNotice } from '../components/LibraryNotice';
import { Footer, RoundButton, Sheet } from '../components/shell';
import { catalogue } from '../content';
import type { CourseSummary } from '../content-types';
import { useRecord } from '../learner';
import { useLibrary } from '../library';
import { useNav } from '../nav';
import { mix, useTheme } from '../theme';
import { COLUMN, T, TextButton } from '../ui';

/** Lower case, without accents or punctuation, so "Pre-school" matches "preschool" and "pre school". */
const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ');

export function Explore({ category: initial }: { category?: string }) {
  const t = useTheme();
  const nav = useNav();
  const library = useLibrary();
  const states = useCourseStates();
  const record = useRecord();
  const { width } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(initial && catalogue.categories[initial] ? initial : null);
  const [savedOpen, setSavedOpen] = useState(false);

  // Every course this learner can open, and those coming later for their age.
  const index = useMemo(
    () =>
      catalogue.courses
        .filter((c) => library.shows(c))
        .map((course) => {
          const words = normalise(course.keywords ?? [course.name, course.blurb, course.tagline, catalogue.categories[course.category]?.name ?? '', course.cover.sub ?? ''].join(' '));
          return { course, words, squashed: words.replace(/ /g, '') };
        }),
    [library],
  );

  const trimmed = query.trim();
  const terms = normalise(trimmed).split(' ').filter(Boolean);
  const shown = index.filter(({ course, words, squashed }) => terms.every((term) => words.includes(term) || squashed.includes(term)) && (!category || course.category === category));
  const scope = category ? catalogue.categories[category].name : '';
  const title = trimmed ? `Results for “${trimmed}”${scope ? ` in ${scope}` : ''}` : scope || 'Courses';

  // Until some courses are here, LibraryNotice says why, instead of "0 courses".
  const here = library.courses.length > 0 || library.status === 'ready';

  const open = (course: CourseSummary) => (course.live ? () => nav.push({ name: 'course', id: course.id }) : undefined);

  // The grids: as many columns as fit, of at least 6.8rem for books and two for topics.
  const inner = Math.min(width, COLUMN + t.rem * 2.3) - t.rem * 2.3;
  const gap = t.rem * 0.9;
  const bookWidth = columnsIn(inner, gap, t.rem * 6.8, t.scale).width;
  // One topic to a row where large text leaves too little room for a name, as on the website.
  const half = (inner - t.rem * 0.7) / 2;
  const topicWidth = half < t.rem * 8.2 * Math.max(1, t.scale) ? inner : half;

  const saved = record.me.saved.map((id) => catalogue.courses.find((c) => c.id === id)).filter((c): c is CourseSummary => Boolean(c && c.live && library.byId(c.id)));

  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <T size="2xl" w={700} lh={1.2} header>
          Explore
        </T>
        <View>
          <RoundButton label={`Saved courses${saved.length ? `, ${saved.length}` : ''}`} icon="bookmark" onPress={() => setSavedOpen(true)} />
          {saved.length ? (
            <View pointerEvents="none" style={{ position: 'absolute', top: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: t.gold, borderWidth: 2, borderColor: t.ground }} />
          ) : null}
        </View>
      </View>

      <View style={{ justifyContent: 'center' }}>
        <View style={{ position: 'absolute', left: t.rem, zIndex: 1 }} pointerEvents="none">
          <Icon name="explore" size={t.rem * 1.2} color={t.muted} />
        </View>
        <TextInput
          accessibilityLabel="Search courses"
          value={query}
          onChangeText={setQuery}
          placeholder="Search courses"
          placeholderTextColor={t.muted}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          allowFontScaling={false}
          style={[
            t.font(400),
            { minHeight: Math.max(48, t.rem * 3.3), paddingLeft: t.rem * 2.9, paddingRight: t.rem, borderRadius: 999, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, color: t.ink, fontSize: grown(t.size('base'), t.scale) },
          ]}
        />
      </View>

      <LibraryNotice />

      {/* While searching, the results come straight after the search box. A chosen category stays on show. */}
      {here && (!trimmed || category) ? (
        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            Topics
          </T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.rem * 0.7 }}>
            {/* Only topics with a course for this learner, as the website does. */}
            {Object.entries(catalogue.categories)
              .filter(([id]) => index.some(({ course }) => course.category === id))
              .map(([id, c]) => (
                <TopicTile
                  key={id}
                  name={c.name}
                  blurb={c.blurb}
                  colour={c.colour}
                  pressed={category === id}
                  width={topicWidth}
                  onPress={() => setCategory(category === id ? null : id)}
                />
              ))}
          </View>
        </View>
      ) : null}

      {here ? (
        <View style={{ gap: 12 }}>
          <T size="lg" w={700} lh={1.3} header>
            {title}
          </T>
          <T size="sm" color={t.muted} accessibilityLabel={`${shown.length} ${shown.length === 1 ? 'course' : 'courses'}`}>
            {shown.length} {shown.length === 1 ? 'course' : 'courses'}
          </T>
          {shown.length ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: gap, rowGap: t.rem * 1.1 }}>
              {shown.map(({ course }) => (
                <Book key={course.id} course={course} state={states.get(course.id)} onOpen={open(course)} width={bookWidth} />
              ))}
            </View>
          ) : (
            <View style={{ padding: t.rem * 1.2, borderRadius: 16, backgroundColor: t.surface, borderWidth: 1, borderStyle: 'dashed', borderColor: t.line, alignItems: 'center', gap: 4 }}>
              <T color={t.muted} align="center">
                No courses match that yet.
              </T>
              <TextButton
                label="Show every course"
                align="center"
                onPress={() => {
                  setQuery('');
                  setCategory(null);
                }}
              />
            </View>
          )}
        </View>
      ) : null}
      <Footer />

      <Sheet open={savedOpen} onClose={() => setSavedOpen(false)} title="Saved">
        {saved.length ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: t.rem * 0.9, paddingVertical: 6 }}>
            {saved.map((course) => (
              <Book
                key={course.id}
                course={course}
                state={states.get(course.id)}
                onOpen={() => {
                  setSavedOpen(false);
                  nav.push({ name: 'course', id: course.id });
                }}
              />
            ))}
          </ScrollView>
        ) : (
          <T size="sm" color={t.muted}>
            Nothing saved yet. Tap the bookmark on any course to keep it here.
          </T>
        )}
      </Sheet>
    </>
  );
}

function TopicTile({ name, blurb, colour, pressed, width, onPress }: { name: string; blurb: string; colour: string; pressed: boolean; width: number; onPress: () => void }) {
  const t = useTheme();
  const [size, setSize] = useState({ w: width, h: t.rem * 5.6 });
  const id = `topic${colour.replace('#', '')}`;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${blurb}`}
      accessibilityState={{ selected: pressed }}
      aria-pressed={pressed}
      onPress={onPress}
      onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      style={{
        width,
        minHeight: t.rem * 5.6,
        borderRadius: 18,
        overflow: 'hidden',
        paddingVertical: t.rem * 0.85,
        paddingLeft: t.rem * 0.8,
        paddingRight: t.rem * 0.7,
        gap: t.rem * 0.35,
        borderWidth: 2,
        borderColor: pressed ? '#fff' : 'transparent',
        outlineColor: t.accent,
        outlineWidth: pressed ? 3 : 0,
        outlineStyle: 'solid',
      }}
    >
      <Svg width={size.w} height={size.h} style={{ position: 'absolute', left: -2, top: -2 }}>
        <Defs>
          <LinearGradient id={id} x1="0.25" y1="0" x2="0.75" y2="1">
            <Stop offset="0" stopColor={colour} />
            <Stop offset="1" stopColor={mix(colour, 40, '#000000')} />
          </LinearGradient>
        </Defs>
        <Rect width={size.w} height={size.h} fill={`url(#${id})`} />
        <Circle cx={size.w + t.rem * 1.2 - t.rem * 2.2} cy={size.h + t.rem * 1.4 - t.rem * 2.2} r={t.rem * 2.2} fill="#fff" opacity={0.14} />
      </Svg>
      {/* The longest name, "Relationships", stays whole on the narrowest phones. */}
      <T w={700} lh={1.25} color="#fff" fit={width - 4 - t.rem * 1.5}>
        {name}
      </T>
      <T size="xs" lh={1.3} color="rgba(255,255,255,0.85)">
        {blurb}
      </T>
    </Pressable>
  );
}
