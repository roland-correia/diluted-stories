import { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { clearProfile, client, loadProfile, onSignedOut, type CatalogueCourse, type CatalogueModule, type Profile } from './src/api';
import { Screen, Body } from './src/ui';
import { Welcome } from './src/screens/Welcome';
import { Join } from './src/screens/Join';
import { Home } from './src/screens/Home';
import { Episode } from './src/screens/Episode';
import { Settings } from './src/screens/Settings';
import { StaffStart } from './src/screens/StaffStart';
import { StaffHome } from './src/screens/StaffHome';
import { ClassDetail } from './src/screens/ClassDetail';
import { Admin } from './src/screens/Admin';
import { Safeguarding } from './src/screens/Safeguarding';
import { Coach } from './src/screens/Coach';

// Keep the splash screen up until the app knows which screen to open, so a
// "Loading" screen never flashes past. It closes without fading.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

type Route =
  | { name: 'loading' }
  | { name: 'welcome' }
  | { name: 'join' }
  | { name: 'staff-start' }
  | { name: 'home' }
  | { name: 'episode'; course: CatalogueCourse; module: CatalogueModule; coach: boolean }
  | { name: 'coach'; course?: { courseId: string; moduleId: string; name: string } }
  | { name: 'settings' }
  // Staff
  | { name: 'staff-home' }
  | { name: 'preview' }
  | { name: 'class'; id: string }
  | { name: 'admin' }
  | { name: 'safeguarding' };

/** Where a signed-in person starts. */
const homeFor = (p: Profile): Route => (p.mode === 'staff' ? { name: 'staff-home' } : { name: 'home' });

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'loading' });
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    loadProfile()
      .catch(() => null)
      .then((p) => {
        setProfile(p);
        setRoute(p ? homeFor(p) : { name: 'welcome' });
      });
    // If the sign-in can't be renewed, go back to the start.
    onSignedOut(() => {
      clearProfile();
      setProfile(null);
      setRoute({ name: 'welcome' });
    });
  }, []);

  useEffect(() => {
    if (route.name !== 'loading') SplashScreen.hide();
  }, [route.name]);

  // Where going back leads from each screen; null lets Android close the app as usual.
  const backFrom = useCallback(
    (r: Route): Route | null => {
      const home: Route = profile ? homeFor(profile) : { name: 'welcome' };
      switch (r.name) {
        case 'join':
        case 'staff-start':
          return { name: 'welcome' };
        case 'episode':
          return profile?.mode === 'staff' ? { name: 'preview' } : { name: 'home' };
        case 'coach':
          return { name: 'home' };
        case 'settings':
        case 'preview':
        case 'class':
        case 'admin':
        case 'safeguarding':
          return home;
        default:
          return null;
      }
    },
    [profile],
  );

  // Android's back button steps back a screen rather than closing the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      const to = backFrom(route);
      if (to) setRoute(to);
      return Boolean(to);
    });
    return () => sub.remove();
  }, [route, backFrom]);

  const ready = (p: Profile) => {
    setProfile(p);
    setRoute(homeFor(p));
  };
  const signedOut = () => {
    setProfile(null);
    setRoute({ name: 'welcome' });
  };
  const go = (r: Route) => () => setRoute(r);
  const back = () => setRoute(backFrom(route) ?? (profile ? homeFor(profile) : { name: 'welcome' }));

  // After a school is deleted, every account in it is gone: forget this device's sign-in.
  const schoolDeleted = async () => {
    await client.signOut().catch(() => undefined);
    await clearProfile();
    signedOut();
  };

  let screen;
  if (route.name === 'loading') {
    screen = (
      <Screen>
        <Body muted>Loading…</Body>
      </Screen>
    );
  } else if (route.name === 'join') {
    screen = <Join onBack={go({ name: 'welcome' })} onReady={ready} />;
  } else if (route.name === 'staff-start') {
    screen = <StaffStart onBack={go({ name: 'welcome' })} onReady={ready} />;
  } else if (!profile || route.name === 'welcome') {
    screen = <Welcome onJoin={go({ name: 'join' })} onStaff={go({ name: 'staff-start' })} onReady={ready} />;
  } else if (route.name === 'episode') {
    screen = (
      <Episode
        profile={profile}
        course={route.course}
        module={route.module}
        coach={route.coach}
        onDone={back}
        onCoach={go({ name: 'coach', course: { courseId: route.course.id, moduleId: route.module.id, name: route.module.name } })}
      />
    );
  } else if (route.name === 'coach') {
    screen = <Coach profile={profile} course={route.course} onBack={back} />;
  } else if (route.name === 'settings') {
    screen = <Settings profile={profile} onBack={back} onSignedOut={signedOut} />;
  } else if (profile.mode === 'staff') {
    if (route.name === 'preview') {
      screen = (
        <Home
          profile={profile}
          onOpen={(course, module) => setRoute({ name: 'episode', course, module, coach: false })}
          onSettings={go({ name: 'settings' })}
          onCoach={() => undefined}
          onBack={back}
        />
      );
    } else if (route.name === 'class') {
      screen = <ClassDetail classId={route.id} onBack={back} />;
    } else if (route.name === 'admin' && profile.role === 'admin') {
      screen = <Admin profile={profile} onBack={back} onSchoolDeleted={schoolDeleted} />;
    } else if (route.name === 'safeguarding' && profile.isDsl) {
      screen = <Safeguarding profile={profile} onBack={back} />;
    } else {
      screen = (
        <StaffHome
          profile={profile}
          onProfile={setProfile}
          onClass={(id) => setRoute({ name: 'class', id })}
          onPreview={go({ name: 'preview' })}
          onAdmin={go({ name: 'admin' })}
          onSafeguarding={go({ name: 'safeguarding' })}
          onSettings={go({ name: 'settings' })}
        />
      );
    }
  } else {
    screen = (
      <Home
        profile={profile}
        onOpen={(course, module, coach) => setRoute({ name: 'episode', course, module, coach })}
        onSettings={go({ name: 'settings' })}
        onCoach={go({ name: 'coach' })}
      />
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      {screen}
    </SafeAreaProvider>
  );
}
