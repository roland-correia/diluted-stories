import { useCallback, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Body, Button, Card, Heading, Notice, Screen, Title } from '../ui';
import { ApiError, client, get, type CatalogueCourse, type CatalogueModule, type Me, type Profile } from '../api';
import { useTheme } from '../theme';

export function Home({
  profile,
  onOpen,
  onSettings,
  onCoach,
  onBack,
}: {
  profile: Profile;
  onOpen: (course: CatalogueCourse, module: CatalogueModule, coach: boolean) => void;
  onSettings: () => void;
  onCoach: () => void;
  /** Staff previewing the courses go back to their classes. */
  onBack?: () => void;
}) {
  const t = useTheme();
  const [courses, setCourses] = useState<CatalogueCourse[] | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [waiting, setWaiting] = useState(0);
  const [coach, setCoach] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      if (profile.mode === 'pupil') {
        // Answers saved on this device go first, so the progress below counts them.
        setWaiting((await client.flush()).waiting);
        const [catalogue, progress, me] = await Promise.all([
          get<{ courses: CatalogueCourse[] }>('/v1/catalogue'),
          get<{ episodesDone: string[] }>('/v1/me/progress'),
          get<Me>('/v1/me'),
        ]);
        setDone(progress.episodesDone);
        setCoach(Boolean(me.org?.coachEnabled));
        setCourses(catalogue.courses);
      } else {
        const path = profile.mode === 'trial' ? `/v1/public/catalogue?ageBand=${profile.ageBand}` : '/v1/catalogue';
        setCourses((await get<{ courses: CatalogueCourse[] }>(path)).courses);
      }
    } catch (e) {
      setError(e instanceof ApiError && e.code === 'offline' ? "You're offline. Connect to load your courses." : "Couldn't load your courses. Try again.");
      if (profile.mode === 'pupil') setWaiting((await client.pending()).length);
    }
  }, [profile]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Screen footer={onBack ? <Button label="Back to classes" kind="secondary" onPress={onBack} /> : <Button label="Settings" kind="secondary" onPress={onSettings} />}>
      <Title>{profile.mode === 'staff' ? 'Preview the courses' : profile.mode === 'pupil' && profile.name ? `Hi, ${profile.name.split(' ')[0]}` : 'Try Good Call'}</Title>
      {profile.mode === 'trial' ? <Body muted>The first episode of each course is open. Join a class for the rest.</Body> : null}
      {profile.mode === 'staff' ? <Body muted>Every episode your school shows, as pupils see it. Your answers aren't saved.</Body> : null}
      {coach ? <Button label="Ask the coach" kind="secondary" onPress={onCoach} hint="An AI that answers questions about the course" /> : null}
      {waiting > 0 ? <Notice>Some answers are saved on this device. They'll be sent when you're back online.</Notice> : null}
      {error ? (
        <>
          <Notice role="alert">{error}</Notice>
          <Button label="Try again" kind="secondary" onPress={load} />
        </>
      ) : null}
      {!courses && !error ? <Body muted>Loading the courses…</Body> : null}
      {courses && courses.length === 0 ? <Notice>There's nothing here for your age yet. Ask your teacher what to try.</Notice> : null}
      {courses?.map((course) => (
        <View key={course.id} style={{ gap: 10 }}>
          <Heading>{course.name}</Heading>
          {course.modules.map((m) => {
            const finished = done.includes(`${course.id}/${m.id}`);
            const status = finished ? 'Done' : m.open ? '' : profile.mode === 'trial' ? 'Join a class to open' : 'Not released yet';
            return (
              <Card
                key={m.id}
                onPress={m.open ? () => onOpen(course, m, coach) : undefined}
                label={`${m.name}. ${m.blurb}.${status ? ` ${status}.` : ''}`}
              >
                <Text style={{ color: m.open ? t.ink : t.muted, fontSize: 18, fontWeight: '700' }}>{m.name}</Text>
                <Text style={{ color: t.muted, fontSize: 16, lineHeight: 22 }}>{m.blurb}</Text>
                {status ? <Text style={{ color: finished ? t.best.ink : t.muted, fontSize: 15, fontWeight: '600' }}>{status}</Text> : null}
              </Card>
            );
          })}
        </View>
      ))}
    </Screen>
  );
}
