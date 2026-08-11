import React from 'react';
import { useXTube } from '../context/XTubeContext';

const CATEGORIES = [
  'All',
  'Coding',
  'Tech',
  'Science',
  'Music',
  'Gaming',
  'AI',
  'Lofi Beats',
  'Sri Lanka',
  'Live',
  'React',
  'Movies',
  'Podcasts',
  'Recently Uploaded'
];

export const CategoryPills: React.FC = () => {
  const { activeCategory, setActiveCategory } = useXTube();

  return (
    <div className="sticky top-14 z-20 bg-white/95 dark:bg-[#0f0f0f]/95 backdrop-blur-md py-2.5 px-4 overflow-x-auto no-scrollbar flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800/60">
      {CATEGORIES.map(cat => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all select-none ${
              isActive
                ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
