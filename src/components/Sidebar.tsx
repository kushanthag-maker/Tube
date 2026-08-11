import React from 'react';
import { 
  Home, PlaySquare, Film, Clock, ThumbsUp, Bookmark, Library, 
  Flame, Music, Gamepad2, Cpu, Newspaper, Trophy, Settings, HelpCircle, 
  ChevronRight, Sparkles
} from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const Sidebar: React.FC = () => {
  const { 
    activeView, setActiveView, sidebarCollapsed, subscriptions, 
    openChannel, openPlaylist, playlists, channelsMap 
  } = useXTube();

  const primaryNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shorts', label: 'Shorts', icon: PlaySquare },
    { id: 'subscriptions', label: 'Subscriptions', icon: Film },
  ];

  const secondaryNav = [
    { id: 'library', label: 'Library', icon: Library },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'watch-later', label: 'Watch Later', icon: Bookmark },
    { id: 'liked', label: 'Liked Videos', icon: ThumbsUp },
  ];

  const exploreNav = [
    { id: 'trending', label: 'Trending', icon: Flame },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
    { id: 'tech', label: 'Tech & AI', icon: Cpu },
  ];

  if (sidebarCollapsed) {
    return (
      <aside className="sticky top-14 left-0 h-[calc(100vh-3.5rem)] w-18 bg-white dark:bg-[#0f0f0f] border-r border-zinc-200 dark:border-zinc-800 flex flex-col items-center py-3 gap-6 text-zinc-700 dark:text-zinc-300 z-30 transition-all">
        {primaryNav.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ${isActive ? 'text-red-600 dark:text-red-500 font-bold bg-red-50 dark:bg-red-950/40' : ''}`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={() => setActiveView('library')}
          className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ${activeView === 'library' ? 'text-red-600 dark:text-red-500 font-bold bg-red-50 dark:bg-red-950/40' : ''}`}
        >
          <Library className="w-5 h-5 mb-1" />
          <span className="text-[10px]">You</span>
        </button>
      </aside>
    );
  }

  return (
    <aside className="sticky top-14 left-0 h-[calc(100vh-3.5rem)] w-60 bg-white dark:bg-[#0f0f0f] border-r border-zinc-200 dark:border-zinc-800 overflow-y-auto p-3 text-zinc-800 dark:text-zinc-200 z-30 transition-all text-sm font-medium">
      {/* Primary Nav */}
      <div className="space-y-1 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        {primaryNav.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-red-600 dark:text-red-500 font-bold' 
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-red-600 dark:text-red-500' : ''}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* You / Library Section */}
      <div className="py-3 border-b border-zinc-200 dark:border-zinc-800 space-y-1">
        <div 
          onClick={() => setActiveView('library')}
          className="flex items-center justify-between px-3 py-1 font-bold text-zinc-900 dark:text-white cursor-pointer group"
        >
          <span className="flex items-center gap-1">You <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></span>
        </div>

        {secondaryNav.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`w-full flex items-center gap-4 px-3 py-2 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-red-600 dark:text-red-500 font-bold' 
                  : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Subscriptions List */}
      <div className="py-3 border-b border-zinc-200 dark:border-zinc-800">
        <h4 className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-500">Subscriptions</h4>
        <div className="mt-1 space-y-1">
          {subscriptions.map(chId => {
            const ch = channelsMap[chId];
            if (!ch) return null;
            return (
              <button
                key={chId}
                onClick={() => openChannel(chId)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-800 dark:text-zinc-200"
              >
                <img src={ch.avatar} alt={ch.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="truncate flex-1 text-left">{ch.name}</span>
                <span className="w-2 h-2 rounded-full bg-blue-500" title="New videos" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Playlists */}
      {playlists.length > 0 && (
        <div className="py-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between px-3 py-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Playlists</h4>
            <button 
              onClick={() => setActiveView('playlists')}
              className="text-xs text-blue-500 hover:underline"
            >
              See all
            </button>
          </div>
          <div className="mt-1 space-y-1">
            {playlists.map(pl => (
              <button
                key={pl.id}
                onClick={() => openPlaylist(pl.id)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-800 dark:text-zinc-200"
              >
                <PlaySquare className="w-4 h-4 text-zinc-400" />
                <span className="truncate text-left">{pl.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Explore Section */}
      <div className="py-3 border-b border-zinc-200 dark:border-zinc-800 space-y-1">
        <h4 className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-500">Explore</h4>
        {exploreNav.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView('trending')}
              className="w-full flex items-center gap-4 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-700 dark:text-zinc-300"
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer info */}
      <div className="p-3 text-xs text-zinc-400 space-y-2">
        <p>© 2026 XTube LLC. Powered by Gemini AI Studio.</p>
      </div>
    </aside>
  );
};
