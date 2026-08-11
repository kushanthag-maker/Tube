import React, { useState } from 'react';
import { CheckCircle2, Bell, Video as VideoIcon, PlaySquare, Info, Plus } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';

export const ChannelView: React.FC = () => {
  const { 
    activeChannelId, channelsMap, videos, shorts, playlists, 
    isSubscribed, toggleSubscribe, setUploadModalOpen 
  } = useXTube();

  const [activeTab, setActiveTab] = useState<'videos' | 'shorts' | 'playlists' | 'about'>('videos');

  const channel = activeChannelId ? channelsMap[activeChannelId] : null;

  if (!channel) return null;

  const channelVideos = videos.filter(v => v.channel.id === channel.id);
  const subscribed = isSubscribed(channel.id);

  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* Banner */}
      <div className="h-44 sm:h-64 w-full bg-zinc-800 relative overflow-hidden">
        {channel.banner ? (
          <img src={channel.banner} alt="Banner" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-red-600 to-purple-600" />
        )}
      </div>

      {/* Channel Header Info */}
      <div className="px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-5">
          <img 
            src={channel.avatar} 
            alt={channel.name} 
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white dark:border-[#0f0f0f] shadow-lg -mt-10 sm:-mt-14"
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              {channel.name}
              {channel.isVerified && <CheckCircle2 className="w-5 h-5 text-blue-500 fill-blue-500" />}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 font-medium mt-1">
              {channel.handle} • {channel.subscribers} subscribers • {channelVideos.length} videos
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1 mt-1 max-w-xl">
              {channel.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {channel.id === 'xtubestudio' && (
            <button
              onClick={() => setUploadModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              <Plus className="w-4 h-4" /> Upload Video
            </button>
          )}

          <button
            onClick={() => toggleSubscribe(channel.id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all shadow ${
              subscribed 
                ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700' 
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            {subscribed ? (
              <>
                <Bell className="w-4 h-4 fill-current" />
                Subscribed
              </>
            ) : (
              'Subscribe'
            )}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 px-4 sm:px-8 border-b border-zinc-200 dark:border-zinc-800 text-sm font-bold text-zinc-600 dark:text-zinc-400">
        <button
          onClick={() => setActiveTab('videos')}
          className={`py-3.5 border-b-2 transition-colors ${
            activeTab === 'videos' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          Videos
        </button>

        <button
          onClick={() => setActiveTab('shorts')}
          className={`py-3.5 border-b-2 transition-colors ${
            activeTab === 'shorts' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          Shorts
        </button>

        <button
          onClick={() => setActiveTab('playlists')}
          className={`py-3.5 border-b-2 transition-colors ${
            activeTab === 'playlists' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          Playlists
        </button>

        <button
          onClick={() => setActiveTab('about')}
          className={`py-3.5 border-b-2 transition-colors ${
            activeTab === 'about' ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white' : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
          }`}
        >
          About
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-8">
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {channelVideos.map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        )}

        {activeTab === 'shorts' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {shorts.map(s => (
              <div key={s.id} className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-zinc-900 shadow">
                <img src={s.thumbnailUrl} alt={s.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent p-3 flex flex-col justify-end text-white">
                  <h4 className="text-xs font-bold line-clamp-2">{s.title}</h4>
                  <span className="text-[10px] text-zinc-300">{s.views} views</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'playlists' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map(pl => (
              <div key={pl.id} className="bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden p-4 space-y-2">
                <h3 className="font-bold text-base text-zinc-900 dark:text-white">{pl.title}</h3>
                <p className="text-xs text-zinc-500">{pl.description}</p>
                <span className="text-[10px] text-blue-500 font-bold">{pl.videoIds.length} videos</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-2xl bg-zinc-100 dark:bg-zinc-800/60 rounded-2xl p-6 space-y-4 text-sm text-zinc-800 dark:text-zinc-200">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Description</h3>
            <p className="leading-relaxed">{channel.description}</p>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700 space-y-2 text-xs text-zinc-500">
              <p>Joined: {channel.joinedDate}</p>
              <p>Total Channel Subscribers: {channel.subscribers}</p>
              <p>Verified Creator Status: {channel.isVerified ? 'Yes ✅' : 'No'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
