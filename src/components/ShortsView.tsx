import React, { useState, useRef } from 'react';
import { 
  ThumbsUp, ThumbsDown, MessageSquare, Share2, MoreVertical, 
  Music2, Volume2, VolumeX, Play, Pause, CheckCircle2, Bookmark, Send 
} from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const ShortsView: React.FC = () => {
  const { 
    shorts, toggleLikeVideo, toggleSubscribe, isSubscribed, 
    toggleWatchLater, openChannel, addComment 
  } = useXTube();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showCommentsDrawer, setShowCommentsDrawer] = useState(false);
  const [commentText, setCommentText] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const currentShort = shorts[currentIndex];

  if (!currentShort) return null;

  const subscribed = isSubscribed(currentShort.channel.id);

  const handleNextShort = () => {
    if (currentIndex < shorts.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevShort = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(currentShort.id, commentText.trim());
      setCommentText('');
    }
  };

  return (
    <div className="flex justify-center items-center h-[calc(100vh-3.5rem)] py-4 bg-zinc-950 text-white overflow-hidden">
      <div className="relative flex items-center justify-center h-full gap-4 max-w-lg w-full px-2">
        
        {/* Main Vertical Short Video Player Card */}
        <div className="relative w-full h-full max-h-[720px] aspect-[9/16] rounded-3xl overflow-hidden bg-black shadow-2xl flex items-center justify-center border border-zinc-800">
          <video
            ref={videoRef}
            src={currentShort.videoUrl}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            onClick={togglePlay}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Top Controls: Sound & Play state */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-black/50 backdrop-blur hover:bg-black/80 text-white transition-colors"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-black/50 backdrop-blur hover:bg-black/80 text-white transition-colors"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
          </div>

          {/* Bottom Info Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col gap-3 z-10">
            {/* Channel info & Subscribe */}
            <div className="flex items-center gap-3">
              <img
                src={currentShort.channel.avatar}
                alt={currentShort.channel.name}
                onClick={() => openChannel(currentShort.channel.id)}
                className="w-10 h-10 rounded-full object-cover border-2 border-white cursor-pointer"
              />
              <div 
                onClick={() => openChannel(currentShort.channel.id)}
                className="cursor-pointer"
              >
                <h4 className="font-bold text-sm text-white flex items-center gap-1">
                  {currentShort.channel.name}
                  {currentShort.channel.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 fill-blue-400" />}
                </h4>
                <p className="text-[11px] text-zinc-300">@{currentShort.channel.handle}</p>
              </div>

              <button
                onClick={() => toggleSubscribe(currentShort.channel.id)}
                className={`ml-auto px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  subscribed ? 'bg-zinc-800 text-white' : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
              >
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            {/* Title & Description */}
            <p className="text-sm font-semibold text-white line-clamp-2 leading-snug">
              {currentShort.title}
            </p>

            {/* Audio track line */}
            <div className="flex items-center gap-2 text-xs text-zinc-300">
              <Music2 className="w-3.5 h-3.5 animate-spin" />
              <span className="truncate">{currentShort.channel.name} • Original Audio</span>
            </div>
          </div>
        </div>

        {/* Right Action Column (Like, Dislike, Comment, Share, Remix, Nav) */}
        <div className="flex flex-col gap-5 items-center justify-end h-full pb-8 text-white z-20">
          {/* Like */}
          <button
            onClick={() => toggleLikeVideo(currentShort)}
            className="flex flex-col items-center gap-1 group"
          >
            <div className={`p-3 rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors ${currentShort.isLiked ? 'text-red-500 bg-red-950/60' : ''}`}>
              <ThumbsUp className={`w-6 h-6 ${currentShort.isLiked ? 'fill-current' : ''}`} />
            </div>
            <span className="text-xs font-semibold">{currentShort.likesFormatted}</span>
          </button>

          {/* Dislike */}
          <button className="flex flex-col items-center gap-1">
            <div className="p-3 rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors">
              <ThumbsDown className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">Dislike</span>
          </button>

          {/* Comments Drawer Toggle */}
          <button
            onClick={() => setShowCommentsDrawer(true)}
            className="flex flex-col items-center gap-1"
          >
            <div className="p-3 rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors">
              <MessageSquare className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">{currentShort.comments.length}</span>
          </button>

          {/* Save / Watch Later */}
          <button
            onClick={() => toggleWatchLater(currentShort)}
            className="flex flex-col items-center gap-1"
          >
            <div className="p-3 rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors">
              <Bookmark className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">Save</span>
          </button>

          {/* Navigation up/down */}
          <div className="flex flex-col gap-2 pt-2 border-t border-zinc-800">
            <button
              onClick={handlePrevShort}
              disabled={currentIndex === 0}
              className="p-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-xs font-bold"
              title="Previous Short"
            >
              ▲
            </button>
            <button
              onClick={handleNextShort}
              disabled={currentIndex === shorts.length - 1}
              className="p-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 text-xs font-bold"
              title="Next Short"
            >
              ▼
            </button>
          </div>
        </div>

      </div>

      {/* Shorts Comment Drawer Modal */}
      {showCommentsDrawer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-end sm:items-center">
          <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4 text-white max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <h3 className="font-bold text-base">Comments ({currentShort.comments.length})</h3>
              <button onClick={() => setShowCommentsDrawer(false)} className="text-zinc-400 hover:text-white font-bold text-xl">
                &times;
              </button>
            </div>

            {/* Comment list */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {currentShort.comments.map(c => (
                <div key={c.id} className="flex gap-3 text-xs">
                  <img src={c.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                  <div>
                    <span className="font-bold text-zinc-300">{c.author} • {c.timestamp}</span>
                    <p className="mt-0.5 text-zinc-100">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Post comment */}
            <form onSubmit={handlePostComment} className="flex gap-2 pt-3 border-t border-zinc-800">
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-red-500 text-white"
              />
              <button type="submit" className="p-2 bg-red-600 rounded-full text-white">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
