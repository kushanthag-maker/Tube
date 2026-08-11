import React from 'react';
import { Play, Pause, X, Maximize2 } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const MiniPlayer: React.FC = () => {
  const { miniPlayerVideo, isMiniPlayerOpen, setIsMiniPlayerOpen, playVideo } = useXTube();
  const [isPlaying, setIsPlaying] = React.useState(true);

  if (!isMiniPlayerOpen || !miniPlayerVideo) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl text-white flex flex-col group">
      {/* Video Container */}
      <div className="relative aspect-video bg-black">
        <video
          src={miniPlayerVideo.videoUrl}
          autoPlay
          loop
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Hover Controls */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button
            onClick={() => {
              playVideo(miniPlayerVideo);
              setIsMiniPlayerOpen(false);
            }}
            className="p-2 rounded-full bg-black/60 hover:bg-black text-white"
            title="Expand Full Screen"
          >
            <Maximize2 className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsMiniPlayerOpen(false)}
            className="p-2 rounded-full bg-black/60 hover:bg-black text-white"
            title="Close Miniplayer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 flex items-center justify-between">
        <div className="min-w-0 flex-1 pr-2">
          <h4 className="text-xs font-bold truncate">{miniPlayerVideo.title}</h4>
          <p className="text-[10px] text-zinc-400 truncate">{miniPlayerVideo.channel.name}</p>
        </div>

        <button
          onClick={() => setIsMiniPlayerOpen(false)}
          className="p-1 text-zinc-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
