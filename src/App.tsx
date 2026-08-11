import React from 'react';
import { XTubeProvider, useXTube } from './context/XTubeContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CategoryPills } from './components/CategoryPills';
import { VideoGrid } from './components/VideoGrid';
import { WatchView } from './components/WatchView';
import { ShortsView } from './components/ShortsView';
import { ChannelView } from './components/ChannelView';
import { LibraryView } from './components/LibraryView';
import { HistoryView } from './components/HistoryView';
import { SubscriptionsView } from './components/SubscriptionsView';
import { PlaylistsView } from './components/PlaylistsView';
import { UploadModal } from './components/UploadModal';
import { VoiceSearchModal } from './components/VoiceSearchModal';
import { MiniPlayer } from './components/MiniPlayer';

const MainContent: React.FC = () => {
  const { activeView } = useXTube();

  return (
    <div className="flex-1 min-w-0 bg-white dark:bg-[#0f0f0f] text-zinc-900 dark:text-zinc-100 min-h-[calc(100vh-3.5rem)] transition-colors">
      {activeView === 'watch' && <WatchView />}
      {activeView === 'shorts' && <ShortsView />}
      {activeView === 'channel' && <ChannelView />}
      {activeView === 'library' && <LibraryView />}
      {activeView === 'history' && <HistoryView />}
      {activeView === 'subscriptions' && <SubscriptionsView />}
      {(activeView === 'playlists' || activeView === 'playlist-detail') && <PlaylistsView />}
      {(activeView === 'liked' || activeView === 'watch-later') && <LibraryView />}
      
      {(activeView === 'home' || activeView === 'search' || activeView === 'trending') && (
        <>
          <CategoryPills />
          <VideoGrid />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <XTubeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0f0f0f] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors antialiased">
        <Header />
        
        <div className="flex flex-1 relative">
          <Sidebar />
          <MainContent />
        </div>

        <UploadModal />
        <VoiceSearchModal />
        <MiniPlayer />
      </div>
    </XTubeProvider>
  );
}
