// The learner's main screens, in the website's frame: the app bar on top, the tab bar
// below (Home, Search, Profile).

import { useEffect, useRef } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { AppBar, TabBar, type Tab } from '../components/shell';
import { useNav } from '../nav';
import { useFacts } from '../progress';
import { Screen } from '../ui';
import { Home } from './Home';
import { Profile } from './Profile';
import { Search } from './Search';

export function Tabs({ tab, focus }: { tab: Tab; focus?: 'stats' | 'settings' }) {
  const nav = useNav();
  const { points } = useFacts();
  const scroll = useRef<ScrollViewInstance>(null);
  const go = (to: Tab, f?: 'stats' | 'settings') => nav.reset({ name: 'tabs', tab: to, focus: f });

  // A new tab starts at the top.
  useEffect(() => {
    if (!focus) scroll.current?.scrollTo({ y: 0, animated: false });
  }, [tab, focus]);

  return (
    <Screen key={tab} scrollRef={scroll} edges={['top', 'left', 'right']} header={<AppBar points={points} onHome={() => go('home')} onPoints={() => go('profile', 'stats')} />} bottom={<TabBar current={tab} onTab={(to) => go(to)} />}>
      {tab === 'home' ? <Home /> : tab === 'search' ? <Search /> : <Profile focus={focus} scroll={scroll} />}
    </Screen>
  );
}
