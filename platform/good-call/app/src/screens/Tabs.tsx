// The learner's main screens, in the website's frame: the app bar on top, the tab bar
// below (Home, Spaces, Explore, Profile, and the brand button for About).

import { useEffect, useRef } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { AppBar, TabBar, type Tab } from '../components/shell';
import { useFacts } from '../components/books';
import { useNav } from '../nav';
import { Screen } from '../ui';
import { Home } from './Home';
import { Explore } from './Explore';
import { Profile } from './Profile';
import { About } from './About';
import { Spaces } from './Spaces';

export function Tabs({ tab, focus, category }: { tab: Tab; focus?: 'stats' | 'points' | 'settings'; category?: string }) {
  const nav = useNav();
  const facts = useFacts();
  const scroll = useRef<ScrollViewInstance>(null);
  const go = (to: Tab, f?: 'stats' | 'points' | 'settings') => nav.reset({ name: 'tabs', tab: to, focus: f });

  // A new tab starts at the top.
  useEffect(() => {
    if (!focus) scroll.current?.scrollTo({ y: 0, animated: false });
  }, [tab, focus]);

  return (
    <Screen
      key={tab}
      scrollRef={scroll}
      edges={['top', 'left', 'right']}
      header={<AppBar streak={facts.streak} points={facts.points} onHome={() => go('home')} onStreak={() => go('profile', 'stats')} onPoints={() => go('profile', 'points')} />}
      bottom={<TabBar current={tab} onTab={(to) => go(to)} />}
    >
      {tab === 'home' ? <Home /> : tab === 'spaces' ? <Spaces /> : tab === 'explore' ? <Explore category={category} /> : tab === 'profile' ? <Profile focus={focus} scroll={scroll} /> : <About scroll={scroll} />}
    </Screen>
  );
}
