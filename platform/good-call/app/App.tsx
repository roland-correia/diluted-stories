import { useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { clearProfile, loadProfile, onSignedOut, type CatalogueCourse, type CatalogueModule, type Profile } from './src/api';
import { Screen, Body } from './src/ui';
import { Welcome } from './src/screens/Welcome';
import { Join } from './src/screens/Join';
import { Home } from './src/screens/Home';
import { Episode } from './src/screens/Episode';
import { Settings } from './src/screens/Settings';

// Keep the splash screen up until the app knows which screen to open, so a
// "Loading" screen never flashes past. It closes without fading.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

type Route =
  | { name: 'loading' }
  | { name: 'welcome' }
  | { name: 'join' }
  | { name: 'home' }
  | { name: 'episode'; course: CatalogueCourse; module: CatalogueModule }
  | { name: 'settings' };

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'loading' });
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    loadProfile()
      .catch(() => null)
      .then((p) => {
        setProfile(p);
        setRoute(p ? { name: 'home' } : { name: 'welcome' });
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

  // Android's back button steps back a screen rather than closing the app.
  useEffect(() => {
    const back = (): Route | null =>
      route.name === 'join' ? { name: 'welcome' } : route.name === 'episode' || route.name === 'settings' ? { name: 'home' } : null;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      const to = back();
      if (to) setRoute(to);
      return Boolean(to);
    });
    return () => sub.remove();
  }, [route]);

  const ready = (p: Profile) => {
    setProfile(p);
    setRoute({ name: 'home' });
  };
  const signedOut = () => {
    setProfile(null);
    setRoute({ name: 'welcome' });
  };

  let screen;
  if (route.name === 'loading') {
    screen = (
      <Screen>
        <Body muted>Loading…</Body>
      </Screen>
    );
  } else if (route.name === 'join') {
    screen = <Join onBack={() => setRoute({ name: 'welcome' })} onReady={ready} />;
  } else if (!profile || route.name === 'welcome') {
    screen = <Welcome onJoin={() => setRoute({ name: 'join' })} onReady={ready} />;
  } else if (route.name === 'episode') {
    screen = <Episode profile={profile} course={route.course} module={route.module} onDone={() => setRoute({ name: 'home' })} />;
  } else if (route.name === 'settings') {
    screen = <Settings profile={profile} onBack={() => setRoute({ name: 'home' })} onSignedOut={signedOut} />;
  } else {
    screen = <Home profile={profile} onOpen={(course, module) => setRoute({ name: 'episode', course, module })} onSettings={() => setRoute({ name: 'settings' })} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      {screen}
    </SafeAreaProvider>
  );
}
