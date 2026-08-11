import React, { useState } from 'react';
import { Clock, Trash2, Search } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';

export const HistoryView: React.FC = () => {
  const { watchHistory, clearHistory, removeFromHistory } = useXTube();
  const [filterText, setFilterText] = useState('');

  const filteredHistory = watchHistory.filter(v => 
    v.title.toLowerCase().includes(filterText.toLowerCase()) ||
    v.channel.name.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <Clock className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Watch History</h1>
            <p className="text-xs text-zinc-500">Manage and clear your video viewing activity</p>
          </div>
        </div>

        {watchHistory.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-200 transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Clear All Watch History
          </button>
        )}
      </div>

      {/* Filter bar */}
      {watchHistory.length > 0 && (
        <div className="flex items-center gap-2 max-w-md bg-zinc-100 dark:bg-zinc-800 px-3 py-2 rounded-xl text-xs">
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search watch history..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full bg-transparent focus:outline-none text-zinc-900 dark:text-white"
          />
        </div>
      )}

      {/* List */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-20 text-zinc-500 text-sm">
          No watch history matching your criteria.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map(v => (
            <div key={v.id} className="relative group">
              <VideoCard video={v} horizontal />
              <button
                onClick={() => removeFromHistory(v.id)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                title="Remove from history"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
