import { TabButton } from './TabButton';
import type { TabId } from './types';

type TabBarProps = { active: TabId; onSelect: (tab: TabId) => void };

export const TabBar = ({ active, onSelect }: TabBarProps) => (
  <div className="mb-3.5 flex gap-2.5 rounded-full bg-white/10 p-1.5">
    <TabButton active={active === 'space'} onClick={() => onSelect('space')}>
      🌍 Space Explorer
    </TabButton>
    <TabButton active={active === 'santa'} onClick={() => onSelect('santa')}>
      🎅 Santa &amp; the North Star
    </TabButton>
  </div>
);
