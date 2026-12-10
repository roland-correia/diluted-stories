import { useCallback, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Body, Button, Card, Heading, Notice, Screen, Title } from '../ui';
import { ApiError, client, get, type CatalogueCourse, type CatalogueModule, type Profile } from '../api';
import { useTheme } from '../theme';

export function Home({ profile, onOpen, onSettings }: { profile: Profile; onOpen: (course: CatalogueCourse, module: CatalogueModule) => void; onSettings: () => void }) {
  const t = useTheme();
  const [courses, setCourses] = useState<CatalogueCourse[] | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [waiting, setWaiting] = useState(0);

  const load = useCallback(async () => {
    setError('');
    try {
      const query = profile.mode === 'trial' ? `?ageBand=${profile.ageBand}` : '';
      const catalogue = await get<{ courses: CatalogueCourse[] }>(`/v1/catalogue${query}`);
      setCourses(catalogue.courses);
      if (profile.mode === 'pupil') {
        setDone((await get<{ episodesDone: string[] }>('/v1/me/progress')).episodesDone);
        setWaiting((await client.flush()).waiting);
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
    <Screen footer={<Button label="Settings" kind="secondary" onPress={onSettings} />}>
      <Title>{profile.mode === 'pupil' && profile.name ? `Hi, ${profile.name.split(' ')[0]}` : 'Try Good Call'}</Title>
      {profile.mode === 'trial' ? <Body muted>The first episode of each course is open. Join a class for the rest.</Body> : null}
      {waiting > 0 ? <Notice>Some answers are saved on this device. They'll be sent when you're back online.</Notice> : null}
      {error ? (
        <>
          <Notice role="alert">{error}</Notice>
          <Button label="Try again" kind="secondary" onPress={load} />
        </>
      ) : null}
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
                onPress={m.open ? () => onOpen(course, m) : undefined}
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
