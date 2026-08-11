import React, { useState } from 'react';
import { PlaySquare, Plus, Trash2 } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';

export const PlaylistsView: React.FC = () => {
  const { playlists, createPlaylist, openPlaylist, activePlaylistId, videos, removeVideoFromPlaylist } = useXTube();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const activePlaylist = playlists.find(p => p.id === activePlaylistId);
  const playlistVideos = activePlaylist ? videos.filter(v => activePlaylist.videoIds.includes(v.id)) : [];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      createPlaylist(newTitle.trim(), newDesc.trim());
      setNewTitle('');
      setNewDesc('');
      setShowCreateModal(false);
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <PlaySquare className="w-8 h-8 text-purple-600" />
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Playlists</h1>
            <p className="text-xs text-zinc-500">Organize your saved collections</p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors shadow-md shadow-purple-600/30"
        >
          <Plus className="w-4 h-4" /> Create New Playlist
        </button>
      </div>

      {/* Playlist Details if open */}
      {activePlaylist && (
        <div className="bg-zinc-100 dark:bg-zinc-800/80 rounded-3xl p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">{activePlaylist.title}</h2>
            <p className="text-sm text-zinc-500 mt-1">{activePlaylist.description}</p>
            <span className="text-xs font-bold text-purple-500 mt-2 block">{playlistVideos.length} videos</span>
          </div>

          <div className="space-y-4">
            {playlistVideos.map(v => (
              <div key={v.id} className="relative group">
                <VideoCard video={v} horizontal />
                <button
                  onClick={() => removeVideoFromPlaylist(activePlaylist.id, v.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove from playlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Playlists Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {playlists.map(pl => (
          <div
            key={pl.id}
            onClick={() => openPlaylist(pl.id)}
            className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 hover:border-purple-500 cursor-pointer transition-all space-y-3"
          >
            <h3 className="font-bold text-lg text-zinc-900 dark:text-white">{pl.title}</h3>
            <p className="text-xs text-zinc-500 line-clamp-2">{pl.description}</p>
            <span className="text-xs font-bold text-purple-500">{pl.videoIds.length} videos</span>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-md p-6 text-zinc-900 dark:text-white shadow-2xl">
            <h3 className="text-lg font-bold mb-4">Create Playlist</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chill Music & Tech"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Optional description..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-purple-500 text-zinc-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
