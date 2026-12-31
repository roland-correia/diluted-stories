// The learner's main screens, in the website's frame: the app bar on top, the tab bar
// below (Home, Search, Profile).

import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBar, TabBar, type Tab } from '../components/shell';
import { useNav } from '../nav';
import { useFacts } from '../progress';
import { useTheme } from '../theme';
import { Screen } from '../ui';
import { skies, skyAt } from '../website';
import { Home } from './Home';
import { Profile } from './Profile';
import { Search } from './Search';

export function Tabs({ tab, focus }: { tab: Tab; focus?: 'stats' | 'settings' }) {
  const t = useTheme();
  const nav = useNav();
  const insets = useSafeAreaInsets();
  const { points } = useFacts();
  const scroll = useRef<ScrollViewInstance>(null);
  const go = (to: Tab, f?: 'stats' | 'settings') => nav.reset({ name: 'tabs', tab: to, focus: f });
  // On Home the bar is part of the sky, until the view has been scrolled past.
  const [past, setPast] = useState(false);
  const sky = tab === 'home' && !past ? skies[skyAt()] : undefined;

  // A new tab starts at the top.
  useEffect(() => {
    if (!focus) scroll.current?.scrollTo({ y: 0, animated: false });
    setPast(false);
  }, [tab, focus]);

  return (
    <Screen
      key={tab}
      scrollRef={scroll}
      edges={['left', 'right']}
      onScrolled={(y) => setPast(y > t.rem * 12)}
      header={
        <View style={{ paddingTop: insets.top, backgroundColor: sky?.back ?? t.ground }}>
          {sky ? <StatusBar style={sky.ink === '#ffffff' ? 'light' : 'dark'} /> : null}
          <AppBar points={points} onHome={() => go('home')} onPoints={() => go('profile', 'stats')} ink={sky?.ink} />
        </View>
      }
      bottom={<TabBar current={tab} onTab={(to) => go(to)} />}
    >
      {tab === 'home' ? <Home /> : tab === 'search' ? <Search /> : <Profile focus={focus} scroll={scroll} />}
    </Screen>
  );
}
