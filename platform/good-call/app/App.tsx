import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, BackHandler, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  Lexend_300Light,
  Lexend_400Regular,
  Lexend_500Medium,
  Lexend_600SemiBold,
  Lexend_700Bold,
  Lexend_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/lexend';
import { Resender } from '../client/src/resend';
import { clearProfile, client, get, loadProfile, onSignedOut, saveProfile, type Me, type Profile } from './src/api';
import { grownUp } from './src/age';
import { ThemeProvider, useTheme } from './src/theme';
import { ActivityArea, useActivity } from './src/activity';
import { eraseRecord, mergeAnswers, openRecord, updateMe, type Answer } from './src/learner';
import { forgetLibrary, LibraryProvider, useLibrary } from './src/library';
import { NavContext, type Nav, type Route } from './src/nav';
import { SessionContext, type Session } from './src/session';
import { SettingsProvider, ToastProvider } from './src/components/shell';
import { Opening } from './src/components/Opening';
import { stopSpeaking } from './src/voice';
import { Start } from './src/screens/Start';
import { Choose } from './src/screens/Choose';
import { Join } from './src/screens/Join';
import { StaffStart } from './src/screens/StaffStart';
import { Tabs } from './src/screens/Tabs';
import { Reader } from './src/screens/Reader';
import { Recap } from './src/screens/Recap';
import { GameScreen } from './src/screens/Games';
import { SpaceScreen } from './src/screens/Space';
import { ArticleScreen } from './src/screens/Article';
import { About } from './src/screens/About';
import { Journey } from './src/screens/Journey';
import { CharacterEditor } from './src/screens/CharacterEditor';
import { Settings } from './src/screens/Settings';
import { StaffHome } from './src/screens/StaffHome';
import { ClassDetail } from './src/screens/ClassDetail';
import { Admin } from './src/screens/Admin';
import { Safeguarding } from './src/screens/Safeguarding';
import { Coach } from './src/screens/Coach';

// Keep the splash screen up until the app knows which screen to open and its font is
// ready, so nothing flashes past in the wrong font. The opening screen takes over.
SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Lexend_300Light,
    Lexend_400Regular,
    Lexend_500Medium,
    Lexend_600SemiBold,
    Lexend_700Bold,
    Lexend_800ExtraBold,
  });
  return (
    <SafeAreaProvider>
      <ThemeProvider fonts={fontsLoaded && !fontError}>
        <ToastProvider>
          <SettingsProvider>
            <Root fontsDone={fontsLoaded || Boolean(fontError)} />
          </SettingsProvider>
        </ToastProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

/** Where a person starts. */
const homeFor = (p: Profile | null): Route => (!p ? { name: 'start' } : p.mode === 'staff' ? { name: 'staff-home' } : { name: 'tabs', tab: 'home' });

/** Opens the learner's record that goes with who is signed in. */
const openRecordFor = (p: Profile | null) => openRecord(p?.mode === 'staff' ? 'memory' : p?.mode === 'pupil' ? 'pupil' : 'free');

function Root({ fontsDone }: { fontsDone: boolean }) {
  const t = useTheme();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [stack, setStack] = useState<Route[]>([]);
  const [opening, setOpening] = useState(true);
  const [coach, setCoach] = useState(false);
  const current = useRef<Profile | null>(null);
  current.current = profile ?? null;

  /** Back to the start. A pupil's class record and list of modules go with them: the server keeps their answers. */
  const leave = useCallback(async () => {
    stopSpeaking();
    if (current.current?.mode === 'pupil') {
      await eraseRecord('pupil');
      await forgetLibrary();
    }
    await openRecord('free');
    setProfile(null);
    setCoach(false);
    setStack([{ name: 'start' }]);
  }, []);

  useEffect(() => {
    loadProfile()
      .catch(() => null)
      .then(async (saved) => {
        const p = saved && grownUp(saved);
        if (p && p !== saved) await saveProfile(p).catch(() => undefined);
        await openRecordFor(p);
        setProfile(p);
        setStack([homeFor(p)]);
      });
    // If the sign-in can't be renewed, go back to the start.
    onSignedOut(() => {
      clearProfile();
      leave();
    });
  }, [leave]);

  const loaded = profile !== undefined && fontsDone;
  useEffect(() => {
    if (loaded) SplashScreen.hide();
  }, [loaded]);

  // The window behind the app matches the background, so nothing flashes white.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(t.ground).catch(() => undefined);
  }, [t.ground]);

  // A 16th or 18th birthday while the app was asleep moves someone up an age group.
  useEffect(() => {
    if (profile?.mode !== 'trial') return;
    const sub = AppState.addEventListener('change', (state) => {
      const now = state === 'active' ? grownUp(profile) : profile;
      if (now === profile) return;
      saveProfile(now).catch(() => undefined);
      setProfile(now);
    });
    return () => sub.remove();
  }, [profile]);

  // A pupil's answers: any saved offline go first, then those the server has (from
  // another device, or before this copy of the app) are added to this device's.
  useEffect(() => {
    if (profile?.mode !== 'pupil') return;
    let cancelled = false;
    (async () => {
      await client.flush().catch(() => undefined);
      try {
        const [progress, me] = await Promise.all([get<{ answers: Record<string, { optionIndex: number; call: Answer['call'] }> }>('/v1/me/progress'), get<Me>('/v1/me')]);
        if (cancelled) return;
        mergeAnswers(Object.fromEntries(Object.entries(progress.answers).map(([id, a]) => [id, { call: a.call, choice: a.optionIndex }])));
        setCoach(Boolean(me.org?.coachEnabled));
      } catch {
        // Offline: this device's answers stand until the next time.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [profile]);

  // Answers made offline are sent once the connection is back, for as long as the app is on screen.
  useEffect(() => {
    if (profile?.mode !== 'pupil') return;
    const resender = new Resender(client);
    if (AppState.currentState !== 'background') resender.start();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') resender.start();
      else if (state === 'background') resender.stop();
    });
    return () => {
      sub.remove();
      resender.stop();
    };
  }, [profile?.mode]);

  const nav = useMemo<Nav>(() => {
    const top = stack[stack.length - 1] ?? { name: 'start' };
    const change = (next: (s: Route[]) => Route[]) => {
      stopSpeaking();
      setStack(next);
    };
    return {
      route: top,
      push: (route) => change((s) => [...s, route]),
      replace: (route) => change((s) => [...s.slice(0, -1), route]),
      back: () => change((s) => (s.length > 1 ? s.slice(0, -1) : s)),
      reset: (route) => change(() => [route]),
      open: (route) => change(() => [{ name: 'tabs', tab: 'home' }, route]),
      canGoBack: stack.length > 1,
    };
  }, [stack]);

  // Android's back button steps back a screen, then to Home, before it closes the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        nav.back();
        return true;
      }
      const top = stack[0];
      if (top?.name === 'tabs' && top.tab !== 'home') {
        nav.reset({ name: 'tabs', tab: 'home' });
        return true;
      }
      if (top?.name === 'join' || top?.name === 'staff-start') {
        nav.reset({ name: 'start' });
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack, nav]);

  const ready = useCallback(async (p: Profile) => {
    await openRecordFor(p);
    setProfile(p);
    setStack([homeFor(p)]);
  }, []);

  const signedOut = leave;

  const session = useMemo<Session>(
    () => ({ profile: profile ?? null, ready, signedOut, setProfile: (p) => setProfile(p), coach }),
    [profile, ready, signedOut, coach],
  );

  if (!loaded) return <View style={{ flex: 1, backgroundColor: t.ground }} />;

  return (
    <SessionContext.Provider value={session}>
      <NavContext.Provider value={nav}>
        <LibraryProvider profile={profile ?? null}>
          <StatusBar style={t.scheme === 'dark' ? 'light' : 'dark'} />
          <ActivityArea>
            <Learner enabled={profile?.mode === 'trial' || profile?.mode === 'pupil'} />
            <Screens route={nav.route} profile={profile ?? null} />
          </ActivityArea>
          {opening ? <Opening onDone={() => setOpening(false)} /> : null}
        </LibraryProvider>
      </NavContext.Provider>
    </SessionContext.Provider>
  );
}

/** The activity clock and celebrations, for a learner whose record is kept. */
function Learner({ enabled }: { enabled: boolean }) {
  const library = useLibrary();
  useActivity(enabled, library.moduleIds);
  return null;
}

function Screens({ route, profile }: { route: Route; profile: Profile | null }) {
  const nav = useContext(NavContext)!;
  const session = useContext(SessionContext)!;
  // After a school is deleted, every account in it is gone: forget this device's sign-in.
  const schoolDeleted = async () => {
    await client.signOut().catch(() => undefined);
    await clearProfile();
    session.signedOut();
  };
  switch (route.name) {
    case 'start':
      return <Start />;
    case 'join':
      return <Join />;
    case 'staff-start':
      return <StaffStart onBack={() => nav.reset({ name: 'start' })} onReady={session.ready} />;
    case 'choose':
      return <Choose onDone={(cast) => (updateMe((me) => ({ ...me, character: { ...me.character, cast } })), nav.back())} />;
    case 'tabs':
      return profile ? <Tabs tab={route.tab} focus={route.focus} /> : <Start />;
    case 'reader':
      return <Reader id={route.id} />;
    case 'recap':
      return <Recap />;
    case 'space':
      return <SpaceScreen key={`${route.id}/${route.scam ?? route.opening ?? route.part ?? ''}`} id={route.id} channel={route.channel} group={route.group} scam={route.scam} opening={route.opening} part={route.part} />;
    case 'article':
      return <ArticleScreen id={route.id} />;
    case 'game':
      return <GameScreen key={route.id} id={route.id} />;
    case 'character':
      return <CharacterEditor />;
    case 'about':
      return <About />;
    case 'journey':
      return <Journey />;
    case 'account':
      return profile ? <Settings profile={profile} onBack={nav.back} onSignedOut={session.signedOut} /> : <Start />;
    case 'coach':
      return profile ? <Coach profile={profile} module={route.module} onBack={nav.back} /> : <Start />;
    case 'staff-home':
      return profile?.mode === 'staff' ? (
        <StaffHome
          profile={profile}
          onProfile={session.setProfile}
          onClass={(id) => nav.push({ name: 'class', id })}
          onPreview={() => nav.push({ name: 'tabs', tab: 'home' })}
          onAdmin={() => nav.push({ name: 'admin' })}
          onSafeguarding={() => nav.push({ name: 'safeguarding' })}
          onSettings={() => nav.push({ name: 'account' })}
        />
      ) : (
        <Start />
      );
    case 'class':
      return profile?.mode === 'staff' ? <ClassDetail classId={route.id} onBack={nav.back} /> : <Start />;
    case 'admin':
      return profile?.mode === 'staff' && profile.role === 'admin' ? <Admin profile={profile} onBack={nav.back} onSchoolDeleted={schoolDeleted} /> : <Start />;
    case 'safeguarding':
      return profile?.mode === 'staff' && profile.isDsl ? <Safeguarding profile={profile} onBack={nav.back} /> : <Start />;
  }
}
