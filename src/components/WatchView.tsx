import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, 
  ThumbsUp, ThumbsDown, Share2, Download, Bookmark, Bell, 
  CheckCircle2, Sparkles, Send, MessageSquare, ListPlus, 
  ChevronDown, ChevronUp, Loader2, Bot, HelpCircle
} from 'lucide-react';
import { useXTube } from '../context/XTubeContext';
import { VideoCard } from './VideoCard';
import { Chapter } from '../types';

export const WatchView: React.FC = () => {
  const { 
    activeVideo, playVideo, toggleLikeVideo, toggleDislikeVideo, 
    toggleSubscribe, isSubscribed, toggleWatchLater, isInWatchLater, 
    playlists, addVideoToPlaylist, videos, addComment, likeComment 
  } = useXTube();

  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Video player controls state
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isTheatreMode, setIsTheatreMode] = useState<boolean>(false);
  const [showChapters, setShowChapters] = useState<boolean>(false);

  // Description expand
  const [descExpanded, setDescExpanded] = useState<boolean>(false);

  // AI Assistant State
  const [activeTab, setActiveTab] = useState<'comments' | 'ai-summary'>('comments');
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isSummarizing, setIsSummarizing] = useState<boolean>(false);
  
  const [aiQuestion, setAiQuestion] = useState<string>('');
  const [aiAnswers, setAiAnswers] = useState<{ q: string; a: string }[]>([]);
  const [isAsking, setIsAsking] = useState<boolean>(false);

  // Comment state
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [commentSort, setCommentSort] = useState<'top' | 'newest'>('top');

  // Copy share feedback
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // Playlist menu
  const [showPlaylistDropdown, setShowPlaylistDropdown] = useState<boolean>(false);

  if (!activeVideo) return null;

  const subscribed = isSubscribed(activeVideo.channel.id);
  const inWatchLater = isInWatchLater(activeVideo.id);

  // Sync Video element events
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.volume = volume || 1;
        setIsMuted(false);
      } else {
        videoRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleFullScreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const jumpToTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Gemini AI Summarizer trigger
  const handleGenerateSummary = async () => {
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeVideo.title,
          description: activeVideo.description,
          transcript: activeVideo.transcript || '',
          duration: activeVideo.duration
        })
      });
      const data = await res.json();
      setAiSummary(data.summary || 'Summary unavailable.');
    } catch (err) {
      console.error(err);
      setAiSummary('Failed to contact Gemini AI. Please try again.');
    } finally {
      setIsSummarizing(false);
    }
  };

  // Gemini AI Q&A trigger
  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    const q = aiQuestion.trim();
    setAiQuestion('');
    setIsAsking(true);

    try {
      const res = await fetch('/api/gemini/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: activeVideo.title,
          description: activeVideo.description,
          question: q,
          history: aiAnswers
        })
      });
      const data = await res.json();
      setAiAnswers(prev => [...prev, { q, a: data.answer || 'No answer provided.' }]);
    } catch (err) {
      console.error(err);
      setAiAnswers(prev => [...prev, { q, a: 'Error processing question with Gemini.' }]);
    } finally {
      setIsAsking(false);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentText.trim()) {
      addComment(activeVideo.id, newCommentText.trim());
      setNewCommentText('');
    }
  };

  const handleShareCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  // Recommended side column videos
  const recommendedVideos = videos.filter(v => v.id !== activeVideo.id);

  return (
    <div className={`p-4 sm:p-6 max-w-7xl mx-auto grid grid-cols-1 ${isTheatreMode ? 'lg:grid-cols-1' : 'lg:grid-cols-3'} gap-6`}>
      
      {/* Left Column: Player, Title, Channel, Actions, Description, Comments & AI */}
      <div className={`${isTheatreMode ? 'col-span-full' : 'lg:col-span-2'} space-y-4`}>
        
        {/* Custom HTML5 Video Player Frame */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl group">
          <video
            ref={videoRef}
            src={activeVideo.videoUrl}
            poster={activeVideo.thumbnailUrl}
            autoPlay
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onClick={togglePlay}
            className="w-full h-full object-contain cursor-pointer"
          />

          {/* Player Overlay Controls */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            {/* Timeline Scrub Slider */}
            <div className="relative flex items-center w-full group/slider">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-white/30 hover:h-2.5 rounded-lg appearance-none cursor-pointer accent-red-600 transition-all"
              />
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between text-white text-xs font-semibold">
              <div className="flex items-center gap-3">
                <button onClick={togglePlay} className="p-1 hover:text-red-500 transition-colors">
                  {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                </button>

                {/* Volume slider */}
                <div className="flex items-center gap-1.5 group/vol">
                  <button onClick={toggleMute} className="p-1 hover:text-red-500 transition-colors">
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 bg-white/40 accent-red-500 rounded cursor-pointer"
                  />
                </div>

                {/* Time Display */}
                <span className="font-mono text-xs tracking-wider">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Playback speed selector */}
                <select
                  value={playbackRate}
                  onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                  className="bg-black/60 text-white text-xs rounded px-1.5 py-0.5 border border-white/20 focus:outline-none"
                >
                  <option value={0.5}>0.5x</option>
                  <option value={1}>1.0x Normal</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2.0x</option>
                </select>

                {/* Theatre Mode */}
                <button
                  onClick={() => setIsTheatreMode(!isTheatreMode)}
                  className={`p-1 hover:text-red-500 transition-colors ${isTheatreMode ? 'text-red-500 font-bold' : ''}`}
                  title="Theatre Mode"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Fullscreen */}
                <button onClick={handleFullScreen} className="p-1 hover:text-red-500 transition-colors" title="Full Screen">
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Title */}
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-tight">
          {activeVideo.title}
        </h1>

        {/* Channel Info & Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          
          {/* Channel Avatar & Subscribe */}
          <div className="flex items-center gap-3">
            <img 
              src={activeVideo.channel.avatar} 
              alt={activeVideo.channel.name} 
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white text-sm flex items-center gap-1">
                {activeVideo.channel.name}
                {activeVideo.channel.isVerified && <CheckCircle2 className="w-4 h-4 text-zinc-400 fill-zinc-400 dark:fill-zinc-600" />}
              </h3>
              <p className="text-xs text-zinc-500">{activeVideo.channel.subscribers} subscribers</p>
            </div>

            <button
              onClick={() => toggleSubscribe(activeVideo.channel.id)}
              className={`ml-2 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                subscribed 
                  ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700' 
                  : 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200'
              }`}
            >
              {subscribed ? (
                <>
                  <Bell className="w-3.5 h-3.5 fill-current" />
                  Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </div>

          {/* Action Buttons: Like, Dislike, Share, Download, Playlist */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {/* Like & Dislike Pill */}
            <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden font-semibold text-xs text-zinc-800 dark:text-zinc-200">
              <button
                onClick={() => toggleLikeVideo(activeVideo)}
                className={`flex items-center gap-1.5 px-3 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors ${
                  activeVideo.isLiked ? 'text-blue-600 dark:text-blue-400' : ''
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${activeVideo.isLiked ? 'fill-current' : ''}`} />
                <span>{activeVideo.likesFormatted}</span>
              </button>
              <div className="w-[1px] h-4 bg-zinc-300 dark:bg-zinc-700" />
              <button
                onClick={() => toggleDislikeVideo(activeVideo)}
                className={`px-3 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors ${
                  activeVideo.isDisliked ? 'text-red-500' : ''
                }`}
              >
                <ThumbsDown className={`w-4 h-4 ${activeVideo.isDisliked ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Share */}
            <button
              onClick={handleShareCopy}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>{shareCopied ? 'Copied!' : 'Share'}</span>
            </button>

            {/* Save to Watch Later */}
            <button
              onClick={() => toggleWatchLater(activeVideo)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold transition-colors ${
                inWatchLater ? 'text-red-500' : 'text-zinc-800 dark:text-zinc-200'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${inWatchLater ? 'fill-current' : ''}`} />
              <span>{inWatchLater ? 'Saved' : 'Save'}</span>
            </button>

            {/* Playlist dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowPlaylistDropdown(!showPlaylistDropdown)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors"
              >
                <ListPlus className="w-4 h-4" />
              </button>

              {showPlaylistDropdown && (
                <div className="absolute right-0 top-10 w-48 bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl p-2 z-30 text-xs font-medium">
                  <p className="px-2 py-1 font-bold text-zinc-500">Save to playlist:</p>
                  {playlists.map(pl => (
                    <button
                      key={pl.id}
                      onClick={() => {
                        addVideoToPlaylist(pl.id, activeVideo.id);
                        setShowPlaylistDropdown(false);
                      }}
                      className="w-full text-left px-2 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-zinc-800 dark:text-zinc-200 truncate"
                    >
                      + {pl.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Video Description Box */}
        <div className="bg-zinc-100 dark:bg-zinc-800/60 rounded-2xl p-4 text-sm text-zinc-800 dark:text-zinc-200 space-y-2">
          <div className="flex items-center gap-3 font-bold text-xs text-zinc-600 dark:text-zinc-400">
            <span>{activeVideo.views} views</span>
            <span>{activeVideo.uploadedAt}</span>
            {activeVideo.tags?.map((t, idx) => (
              <span key={idx} className="text-blue-500">#{t}</span>
            ))}
          </div>

          <p className={`${descExpanded ? '' : 'line-clamp-2'} text-xs sm:text-sm whitespace-pre-line leading-relaxed`}>
            {activeVideo.description}
          </p>

          {/* Chapters Jump List if available */}
          {activeVideo.chapters && activeVideo.chapters.length > 0 && (
            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700/60">
              <button
                onClick={() => setShowChapters(!showChapters)}
                className="text-xs font-bold text-blue-500 flex items-center gap-1 mb-2"
              >
                <span>Video Chapters ({activeVideo.chapters.length})</span>
                {showChapters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              {showChapters && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {activeVideo.chapters.map((chap, idx) => (
                    <button
                      key={idx}
                      onClick={() => jumpToTime(chap.seconds)}
                      className="flex items-center gap-2 p-2 rounded-xl bg-white dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-zinc-200 dark:border-zinc-700/60 text-left transition-colors"
                    >
                      <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50 px-1.5 py-0.5 rounded">
                        {chap.time}
                      </span>
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">{chap.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setDescExpanded(!descExpanded)}
            className="text-xs font-bold text-zinc-900 dark:text-white pt-1 hover:underline flex items-center gap-1"
          >
            {descExpanded ? 'Show less' : 'Show more...'}
          </button>
        </div>

        {/* Tab Switcher: Comments vs Gemini AI Assistant */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center gap-2 pb-2 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'comments'
                  ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Comments ({activeVideo.comments.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-summary')}
              className={`flex items-center gap-2 pb-2 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'ai-summary'
                  ? 'border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400'
                  : 'border-transparent text-zinc-500 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Gemini AI Intelligence</span>
            </button>
          </div>

          {/* TAB 1: COMMENTS */}
          {activeTab === 'comments' && (
            <div className="space-y-6">
              {/* Comment Input */}
              <form onSubmit={handlePostComment} className="flex gap-3 items-start">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
                  alt="User" 
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-white py-1.5 text-sm focus:outline-none text-zinc-900 dark:text-zinc-100"
                  />
                  {newCommentText && (
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setNewCommentText('')}
                        className="px-3 py-1.5 rounded-full text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        Comment
                      </button>
                    </div>
                  )}
                </div>
              </form>

              {/* Comments Thread */}
              <div className="space-y-4">
                {activeVideo.comments.map(c => (
                  <div key={c.id} className="flex gap-3 text-sm">
                    <img src={c.avatar} alt={c.author} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{c.author}</span>
                        <span className="text-[11px] text-zinc-500">{c.timestamp}</span>
                        {c.pinned && (
                          <span className="text-[10px] bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-1.5 py-0.5 rounded font-semibold">
                            Pinned by creator
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">{c.text}</p>

                      <div className="flex items-center gap-3 pt-1 text-xs text-zinc-500">
                        <button 
                          onClick={() => likeComment(activeVideo.id, c.id)}
                          className={`flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white ${c.isLiked ? 'text-blue-500 font-bold' : ''}`}
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{c.likes}</span>
                        </button>
                        <button className="hover:text-zinc-900 dark:hover:text-white">
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                        <button className="font-bold hover:underline text-xs text-zinc-600 dark:text-zinc-400">
                          Reply
                        </button>
                      </div>

                      {/* Nested Replies */}
                      {c.replies && c.replies.map(reply => (
                        <div key={reply.id} className="flex gap-3 pt-2 pl-4 border-l-2 border-zinc-200 dark:border-zinc-800">
                          <img src={reply.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{reply.author}</span>
                              <span className="text-[10px] text-zinc-500">{reply.timestamp}</span>
                            </div>
                            <p className="text-xs text-zinc-800 dark:text-zinc-200">{reply.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: GEMINI AI ASSISTANT */}
          {activeTab === 'ai-summary' && (
            <div className="space-y-6 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50 rounded-2xl p-5">
              
              {/* Summary Trigger */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-bold text-zinc-900 dark:text-white text-base">Gemini Video Summary</h3>
                  </div>
                  <button
                    onClick={handleGenerateSummary}
                    disabled={isSummarizing}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/30 disabled:opacity-50"
                  >
                    {isSummarizing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing with Gemini...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        {aiSummary ? 'Regenerate Summary' : 'Generate AI Summary'}
                      </>
                    )}
                  </button>
                </div>

                {aiSummary && (
                  <div className="bg-white dark:bg-zinc-900 border border-purple-200 dark:border-purple-800/60 rounded-xl p-4 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line shadow-sm">
                    {aiSummary}
                  </div>
                )}
              </div>

              {/* Ask Gemini Questions About Video */}
              <div className="pt-4 border-t border-purple-200 dark:border-purple-900/50 space-y-3">
                <h4 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-purple-500" /> Ask Gemini About This Video
                </h4>

                <form onSubmit={handleAskAi} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. What is the main conclusion of this video?"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    className="flex-1 bg-white dark:bg-zinc-900 border border-purple-200 dark:border-purple-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-900 dark:text-white"
                  />
                  <button
                    type="submit"
                    disabled={isAsking || !aiQuestion.trim()}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 disabled:opacity-50"
                  >
                    {isAsking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                </form>

                {/* Q&A Thread */}
                {aiAnswers.length > 0 && (
                  <div className="space-y-3 mt-3">
                    {aiAnswers.map((item, idx) => (
                      <div key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs space-y-1">
                        <p className="font-bold text-purple-600 dark:text-purple-400">Q: {item.q}</p>
                        <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">{item.a}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

      </div>

      {/* Right Column: Up Next / Recommended Videos */}
      {!isTheatreMode && (
        <div className="space-y-4">
          <h3 className="font-bold text-base text-zinc-900 dark:text-white">Up Next</h3>
          <div className="space-y-3">
            {recommendedVideos.map(video => (
              <VideoCard key={video.id} video={video} horizontal />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
