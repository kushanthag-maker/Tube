import React from 'react';
import { Film, CheckCircle2 } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';

export const SubscriptionsView: React.FC = () => {
  const { subscriptions, channelsMap, videos, openChannel } = useXTube();

  const subVideos = videos.filter(v => subscriptions.includes(v.channel.id));

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <Film className="w-8 h-8 text-red-600" />
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Subscriptions</h1>
          <p className="text-xs text-zinc-500">Latest videos from channels you follow</p>
        </div>
      </div>

      {/* Subscribed Channels Bar */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar border-b border-zinc-100 dark:border-zinc-800">
        {subscriptions.map(chId => {
          const ch = channelsMap[chId];
          if (!ch) return null;
          return (
            <div
              key={chId}
              onClick={() => openChannel(chId)}
              className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0 group"
            >
              <img src={ch.avatar} alt={ch.name} className="w-16 h-16 rounded-full object-cover group-hover:scale-105 transition-transform ring-2 ring-red-500" />
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate max-w-[80px] text-center">{ch.name}</span>
            </div>
          );
        })}
      </div>

      {/* Video Feed */}
      {subVideos.length === 0 ? (
        <div className="text-center py-20 text-zinc-500 text-sm">
          No recent videos from your subscriptions.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
          {subVideos.map(v => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      )}
    </div>
  );
};
