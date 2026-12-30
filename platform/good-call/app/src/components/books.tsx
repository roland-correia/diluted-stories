// Books and progress, as the website shows them: a book on a shelf (its cover, short
// name and age range), the segmented bar of a course's modules, and the words for
// where someone is in a course.

import { memo, useMemo } from 'react';
import { Pressable, View } from 'react-native';
import type { CourseSummary } from '../content-types';
import { courseStates, factsOf, useRecord, type CourseState } from '../learner';
import { useLibrary, type LibraryCourse } from '../library';
import { useTheme } from '../theme';
import { T } from '../ui';
import { Cover } from './Cover';
import { ageLabel, DEFAULT_AGE } from '../website';

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** "Finished", "12 questions, not started" or "3 of 12 answered". */
export function describe(state: CourseState): string {
  if (state.complete) return 'Finished';
  if (state.answered === 0) return `${plural(state.total, 'question')}, not started`;
  return `${state.answered} of ${state.total} answered`;
}

/** "Good morning" before noon, "Good afternoon" until 5pm, then "Good evening", by the device's own clock. */
export function greeting(now = new Date()): string {
  const hour = now.getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const percentOf = (state: CourseState) => (state.total ? Math.round((state.answered / state.total) * 100) : 0);

/** The learner's facts (for points, streaks and achievements) over the courses they can see. */
export function useFacts() {
  const record = useRecord();
  const library = useLibrary();
  return useMemo(() => factsOf(library.courseIds, record), [library.courseIds, record]);
}

/** Every visible course's state, by id. */
export function useCourseStates() {
  const record = useRecord();
  const library = useLibrary();
  return useMemo(() => new Map(courseStates(library.courseIds, record.progress).map((s) => [s.id, s])), [library.courseIds, record.progress]);
}

/** A book on a shelf. Live courses open; those coming later are greyed. */
export const Book = memo(function Book({ course, state, onOpen, width }: { course: CourseSummary; state?: CourseState; onOpen?: () => void; width?: number }) {
  const t = useTheme();
  // On a shelf, wider with larger text, so no word breaks in two. The cover stays cover-sized.
  const w = width ?? t.rem * 7.6 * Math.min(1.75, Math.max(1, t.scale));
  const soon = !course.live || !onOpen;
  const age = ageLabel(course.minAge ?? DEFAULT_AGE);
  const label = soon
    ? `${course.name}. Coming soon. ${age}.`
    : `${course.shortName}${course.cover.sub ? `, ${course.cover.sub}` : ''}. ${age}. ${state ? describe(state) : ''}`;
  return (
    <Pressable
      accessibilityRole={soon ? undefined : 'button'}
      accessibilityLabel={label}
      accessibilityState={soon ? { disabled: true } : undefined}
      disabled={soon}
      onPress={onOpen}
      style={({ pressed }) => ({ width: w, gap: 7, opacity: soon ? 0.6 : 1, transform: [{ translateY: pressed && !t.reduced ? -4 : 0 }] })}
    >
      <Cover course={course} width={Math.min(w, t.rem * 11)} />
      <View style={{ gap: 2 }}>
        <T size="sm" w={700} lh={1.3}>
          {soon ? course.name : course.shortName}
        </T>
        {soon ? (
          <T size="xs" color={t.muted} lh={1.3}>
            Coming soon
          </T>
        ) : course.cover.sub ? (
          <T size="xs" color={t.muted} lh={1.3}>
            {course.cover.sub}
          </T>
        ) : null}
        <AgeLabel age={course.minAge ?? DEFAULT_AGE} />
      </View>
    </Pressable>
  );
});

/** Who a course is written for, under its name: "Ages 13+", as on the website. */
export function AgeLabel({ age, center }: { age: number; center?: boolean }) {
  const t = useTheme();
  return (
    <View style={{ alignSelf: center ? 'center' : 'flex-start', marginTop: center ? 0 : 4, paddingHorizontal: 8, paddingVertical: 1, borderRadius: 999, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface }}>
      <T size="xs" w={700} lh={1.4}>
        {ageLabel(age)}
      </T>
    </View>
  );
}

/**
 * A course's progress, module by module: one segment each, filling as its questions are
 * answered, gold once complete. `wide` marks the module up next (or the current one).
 */
export function ModuleBar({ course, progress, wide, height = 9 }: { course: LibraryCourse; progress: Record<string, unknown>; wide?: string; height?: number }) {
  const t = useTheme();
  return (
    <View style={{ flex: 1, flexDirection: 'row', gap: 4, minWidth: 0 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {course.modules.map((m) => {
        const done = m.ids.filter((id) => progress[id]).length;
        const complete = done === m.ids.length;
        return (
          <View key={m.id} style={{ flexGrow: wide === m.id ? 2.5 : 1, flexBasis: 0, height, borderRadius: 999, backgroundColor: t.line, overflow: 'hidden' }}>
            <View style={{ width: `${(done / Math.max(1, m.ids.length)) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: complete ? t.gold : t.accent }} />
          </View>
        );
      })}
    </View>
  );
}

/** The first module not yet finished. */
export function nextModule(course: LibraryCourse, progress: Record<string, unknown>) {
  return course.modules.find((m) => !m.ids.every((id) => progress[id]));
}
