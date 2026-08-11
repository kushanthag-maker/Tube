import React, { useState, useRef } from 'react';
import { 
  MoreVertical, Clock, Bookmark, ListPlus, Share2, CheckCircle2, 
  Eye, ThumbsUp, Play 
} from 'lucide-react';
import { Video } from '../types';
import { useXTube } from '../context/XTubeContext';

interface VideoCardProps {
  video: Video;
  horizontal?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, horizontal }) => {
  const { playVideo, openChannel, toggleWatchLater, isInWatchLater, playlists, addVideoToPlaylist } = useXTube();
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const inWatchLater = isInWatchLater(video.id);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.origin + '?v=' + video.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (horizontal) {
    return (
      <div 
        onClick={() => playVideo(video)}
        className="flex gap-4 p-2 rounded-2xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 cursor-pointer group transition-colors"
      >
        <div className="relative w-48 sm:w-60 aspect-video rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0">
          <img 
            src={video.thumbnailUrl} 
            alt={video.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded">
            {video.duration}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-snug group-hover:text-blue-500 transition-colors">
              {video.title}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
              {video.views} views • {video.uploadedAt}
            </p>
          </div>

          <div 
            onClick={(e) => { e.stopPropagation(); openChannel(video.channel.id); }}
            className="flex items-center gap-2 mt-2 hover:opacity-80 transition-opacity"
          >
            <img src={video.channel.avatar} alt={video.channel.name} className="w-6 h-6 rounded-full object-cover" />
            <span className="text-xs text-zinc-600 dark:text-zinc-300 font-medium flex items-center gap-1">
              {video.channel.name}
              {video.channel.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 fill-zinc-400 dark:fill-zinc-600" />}
            </span>
          </div>

          <p className="text-xs text-zinc-500 line-clamp-1 mt-2 hidden md:block">
            {video.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="flex flex-col group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => playVideo(video)}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-zinc-900 shadow-sm group-hover:shadow-md transition-all">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
        />

        {/* Video Hover Preview */}
        <video
          ref={videoRef}
          src={video.videoUrl}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover ${isHovered ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
        />

        {/* Duration Badge */}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded shadow">
          {video.duration}
        </span>

        {/* Hover Quick Actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); toggleWatchLater(video); }}
            className="p-1.5 rounded-lg bg-black/70 hover:bg-black text-white backdrop-blur transition-colors"
            title={inWatchLater ? 'Remove from Watch Later' : 'Watch Later'}
          >
            <Bookmark className={`w-4 h-4 ${inWatchLater ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Video Info Details */}
      <div className="flex gap-3 mt-3 px-1">
        <div 
          onClick={(e) => { e.stopPropagation(); openChannel(video.channel.id); }}
          className="flex-shrink-0"
        >
          <img 
            src={video.channel.avatar} 
            alt={video.channel.name} 
            className="w-9 h-9 rounded-full object-cover hover:opacity-80 transition-opacity"
          />
        </div>

        <div className="flex-1 min-w-0 pr-1">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {video.title}
          </h3>

          <div 
            onClick={(e) => { e.stopPropagation(); openChannel(video.channel.id); }}
            className="flex items-center gap-1 mt-1 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            <span className="truncate">{video.channel.name}</span>
            {video.channel.isVerified && (
              <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500 fill-zinc-200 dark:fill-zinc-700" />
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-zinc-500 font-medium">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>

        {/* 3-Dot Options Dropdown */}
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div 
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-8 w-48 bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl p-1 z-30 text-xs font-medium text-zinc-800 dark:text-zinc-200"
            >
              <button
                onClick={() => { toggleWatchLater(video); setShowMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
              >
                <Bookmark className="w-4 h-4 text-zinc-500" />
                <span>{inWatchLater ? 'Remove Watch Later' : 'Save to Watch Later'}</span>
              </button>

              <button
                onClick={() => setShowPlaylistMenu(!showPlaylistMenu)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
              >
                <ListPlus className="w-4 h-4 text-zinc-500" />
                <span>Save to Playlist</span>
              </button>

              {showPlaylistMenu && (
                <div className="pl-6 py-1 bg-zinc-50 dark:bg-zinc-900/50 rounded-lg space-y-1 my-1">
                  {playlists.map(pl => (
                    <button
                      key={pl.id}
                      onClick={() => { addVideoToPlaylist(pl.id, video.id); setShowMenu(false); }}
                      className="w-full text-left py-1 text-[11px] hover:text-blue-500 truncate"
                    >
                      + {pl.title}
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={handleShare}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-left"
              >
                <Share2 className="w-4 h-4 text-zinc-500" />
                <span>{copied ? 'Link Copied!' : 'Share Video'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
