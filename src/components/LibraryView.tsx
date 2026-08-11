import React from 'react';
import { Clock, ThumbsUp, Bookmark, Library, PlaySquare, Trash2 } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';

export const LibraryView: React.FC = () => {
  const { watchHistory, watchLater, likedVideos, playlists, openPlaylist, setActiveView } = useXTube();

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <Library className="w-8 h-8 text-red-600" />
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Your Library</h1>
          <p className="text-xs text-zinc-500">History, saved playlists, watch later & liked videos</p>
        </div>
      </div>

      {/* History Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" /> History
          </h2>
          <button 
            onClick={() => setActiveView('history')}
            className="text-xs font-bold text-blue-500 hover:underline"
          >
            See All ({watchHistory.length})
          </button>
        </div>

        {watchHistory.length === 0 ? (
          <p className="text-xs text-zinc-500">No watch history yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {watchHistory.slice(0, 4).map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        )}
      </div>

      {/* Watch Later Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500" /> Watch Later
          </h2>
          <button 
            onClick={() => setActiveView('watch-later')}
            className="text-xs font-bold text-blue-500 hover:underline"
          >
            See All ({watchLater.length})
          </button>
        </div>

        {watchLater.length === 0 ? (
          <p className="text-xs text-zinc-500">No videos saved to watch later.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {watchLater.slice(0, 4).map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        )}
      </div>

      {/* Liked Videos Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ThumbsUp className="w-5 h-5 text-red-500" /> Liked Videos
          </h2>
          <button 
            onClick={() => setActiveView('liked')}
            className="text-xs font-bold text-blue-500 hover:underline"
          >
            See All ({likedVideos.length})
          </button>
        </div>

        {likedVideos.length === 0 ? (
          <p className="text-xs text-zinc-500">No liked videos yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {likedVideos.slice(0, 4).map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        )}
      </div>

      {/* Custom Playlists */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <PlaySquare className="w-5 h-5 text-purple-500" /> Playlists ({playlists.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {playlists.map(pl => (
            <div 
              key={pl.id}
              onClick={() => openPlaylist(pl.id)}
              className="bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl p-5 hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer transition-colors space-y-2"
            >
              <h3 className="font-bold text-zinc-900 dark:text-white text-base">{pl.title}</h3>
              <p className="text-xs text-zinc-500 line-clamp-2">{pl.description}</p>
              <span className="text-xs font-bold text-blue-500">{pl.videoIds.length} videos</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
