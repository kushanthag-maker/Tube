import React, { createContext, useContext, useState, useEffect } from 'react';
import { Video, ViewType, Playlist, NotificationItem, Channel, Comment } from '../types';
import { INITIAL_VIDEOS, INITIAL_SHORTS, INITIAL_PLAYLISTS, INITIAL_NOTIFICATIONS, CHANNELS } from '../data/mockData';

interface XTubeContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  activeVideo: Video | null;
  playVideo: (video: Video) => void;
  closeVideo: () => void;
  
  activeChannelId: string | null;
  openChannel: (channelId: string) => void;
  
  activePlaylistId: string | null;
  openPlaylist: (playlistId: string) => void;
  
  videos: Video[];
  shorts: Video[];
  playlists: Playlist[];
  
  subscriptions: string[]; // Channel IDs
  toggleSubscribe: (channelId: string) => void;
  isSubscribed: (channelId: string) => boolean;
  
  watchHistory: Video[];
  addToHistory: (video: Video) => void;
  clearHistory: () => void;
  removeFromHistory: (videoId: string) => void;
  
  watchLater: Video[];
  toggleWatchLater: (video: Video) => void;
  isInWatchLater: (videoId: string) => boolean;
  
  likedVideos: Video[];
  toggleLikeVideo: (video: Video) => void;
  toggleDislikeVideo: (video: Video) => void;
  
  // Custom video creator / upload
  uploadVideo: (newVideo: Omit<Video, 'id' | 'views' | 'viewsCount' | 'uploadedAt' | 'likes' | 'likesFormatted' | 'comments'>) => Video;
  
  // Playlist actions
  createPlaylist: (title: string, description: string) => Playlist;
  addVideoToPlaylist: (playlistId: string, videoId: string) => void;
  removeVideoFromPlaylist: (playlistId: string, videoId: string) => void;
  
  // Comments
  addComment: (videoId: string, commentText: string) => void;
  likeComment: (videoId: string, commentId: string) => void;
  
  // Mini Player
  miniPlayerVideo: Video | null;
  setMiniPlayerVideo: (video: Video | null) => void;
  isMiniPlayerOpen: boolean;
  setIsMiniPlayerOpen: (open: boolean) => void;
  
  // Filters & Navigation
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchHistory: string[];
  addSearchHistory: (q: string) => void;
  clearSearchHistory: () => void;
  
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  
  notifications: NotificationItem[];
  markNotificationsAsRead: () => void;
  
  uploadModalOpen: boolean;
  setUploadModalOpen: (open: boolean) => void;
  
  voiceSearchModalOpen: boolean;
  setVoiceSearchModalOpen: (open: boolean) => void;
  
  channelsMap: Record<string, Channel>;
}

const XTubeContext = createContext<XTubeContextType | undefined>(undefined);

export const XTubeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [activePlaylistId, setActivePlaylistId] = useState<string | null>(null);
  
  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('xtube_videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });
  
  const [shorts] = useState<Video[]>(INITIAL_SHORTS);
  
  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const saved = localStorage.getItem('xtube_playlists');
    return saved ? JSON.parse(saved) : INITIAL_PLAYLISTS;
  });
  
  const [subscriptions, setSubscriptions] = useState<string[]>(() => {
    const saved = localStorage.getItem('xtube_subscriptions');
    return saved ? JSON.parse(saved) : ['fireship', 'mkbhd'];
  });
  
  const [watchHistory, setWatchHistory] = useState<Video[]>(() => {
    const saved = localStorage.getItem('xtube_history');
    return saved ? JSON.parse(saved) : [INITIAL_VIDEOS[0], INITIAL_VIDEOS[1]];
  });
  
  const [watchLater, setWatchLater] = useState<Video[]>(() => {
    const saved = localStorage.getItem('xtube_watch_later');
    return saved ? JSON.parse(saved) : [INITIAL_VIDEOS[2]];
  });
  
  const [likedVideos, setLikedVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('xtube_liked');
    return saved ? JSON.parse(saved) : [INITIAL_VIDEOS[0]];
  });
  
  const [miniPlayerVideo, setMiniPlayerVideo] = useState<Video | null>(null);
  const [isMiniPlayerOpen, setIsMiniPlayerOpen] = useState<boolean>(false);
  
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('xtube_search_history');
    return saved ? JSON.parse(saved) : ['React 19', 'MKBHD Tech 2026', 'Quantum Physics', 'Lofi Girl'];
  });
  
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('xtube_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });
  
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [voiceSearchModalOpen, setVoiceSearchModalOpen] = useState<boolean>(false);
  
  // Channels data map
  const [channelsMap, setChannelsMap] = useState<Record<string, Channel>>(CHANNELS);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('xtube_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('xtube_playlists', JSON.stringify(playlists));
  }, [playlists]);

  useEffect(() => {
    localStorage.setItem('xtube_subscriptions', JSON.stringify(subscriptions));
  }, [subscriptions]);

  useEffect(() => {
    localStorage.setItem('xtube_history', JSON.stringify(watchHistory));
  }, [watchHistory]);

  useEffect(() => {
    localStorage.setItem('xtube_watch_later', JSON.stringify(watchLater));
  }, [watchLater]);

  useEffect(() => {
    localStorage.setItem('xtube_liked', JSON.stringify(likedVideos));
  }, [likedVideos]);

  useEffect(() => {
    localStorage.setItem('xtube_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  useEffect(() => {
    localStorage.setItem('xtube_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Actions
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const playVideo = (video: Video) => {
    setActiveVideo(video);
    setActiveView('watch');
    setIsMiniPlayerOpen(false);
    addToHistory(video);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeVideo = () => {
    if (activeVideo) {
      setMiniPlayerVideo(activeVideo);
      setIsMiniPlayerOpen(true);
    }
    setActiveVideo(null);
    setActiveView('home');
  };

  const openChannel = (channelId: string) => {
    setActiveChannelId(channelId);
    setActiveView('channel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPlaylist = (playlistId: string) => {
    setActivePlaylistId(playlistId);
    setActiveView('playlist-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSubscribe = (channelId: string) => {
    setSubscriptions(prev => {
      const exists = prev.includes(channelId);
      const next = exists ? prev.filter(id => id !== channelId) : [...prev, channelId];
      
      // Update subscriber count in channelsMap
      setChannelsMap(cm => {
        const target = cm[channelId];
        if (!target) return cm;
        const newCount = exists ? target.subscriberCount - 1 : target.subscriberCount + 1;
        
        let countFormatted = `${newCount}`;
        if (newCount >= 1000000) countFormatted = `${(newCount / 1000000).toFixed(1)}M`;
        else if (newCount >= 1000) countFormatted = `${(newCount / 1000).toFixed(0)}K`;

        return {
          ...cm,
          [channelId]: {
            ...target,
            subscriberCount: newCount,
            subscribers: countFormatted,
            isSubscribed: !exists
          }
        };
      });

      return next;
    });
  };

  const isSubscribed = (channelId: string) => subscriptions.includes(channelId);

  const addToHistory = (video: Video) => {
    setWatchHistory(prev => {
      const filtered = prev.filter(v => v.id !== video.id);
      return [video, ...filtered];
    });
  };

  const clearHistory = () => {
    setWatchHistory([]);
  };

  const removeFromHistory = (videoId: string) => {
    setWatchHistory(prev => prev.filter(v => v.id !== videoId));
  };

  const toggleWatchLater = (video: Video) => {
    setWatchLater(prev => {
      const exists = prev.some(v => v.id === video.id);
      if (exists) return prev.filter(v => v.id !== video.id);
      return [video, ...prev];
    });
  };

  const isInWatchLater = (videoId: string) => watchLater.some(v => v.id === videoId);

  const toggleLikeVideo = (video: Video) => {
    setLikedVideos(prev => {
      const exists = prev.some(v => v.id === video.id);
      let updated: Video[];
      if (exists) {
        updated = prev.filter(v => v.id !== video.id);
      } else {
        updated = [video, ...prev];
      }

      // Update in videos list
      setVideos(all => all.map(v => {
        if (v.id === video.id) {
          const newLikes = exists ? v.likes - 1 : v.likes + 1;
          return {
            ...v,
            likes: newLikes,
            likesFormatted: newLikes >= 1000 ? `${(newLikes/1000).toFixed(1)}K` : `${newLikes}`,
            isLiked: !exists,
            isDisliked: false
          };
        }
        return v;
      }));

      if (activeVideo && activeVideo.id === video.id) {
        const newLikes = exists ? activeVideo.likes - 1 : activeVideo.likes + 1;
        setActiveVideo({
          ...activeVideo,
          likes: newLikes,
          likesFormatted: newLikes >= 1000 ? `${(newLikes/1000).toFixed(1)}K` : `${newLikes}`,
          isLiked: !exists,
          isDisliked: false
        });
      }

      return updated;
    });
  };

  const toggleDislikeVideo = (video: Video) => {
    if (activeVideo && activeVideo.id === video.id) {
      setActiveVideo({
        ...activeVideo,
        isDisliked: !activeVideo.isDisliked,
        isLiked: false
      });
    }
  };

  const uploadVideo = (newVideoData: Omit<Video, 'id' | 'views' | 'viewsCount' | 'uploadedAt' | 'likes' | 'likesFormatted' | 'comments'>): Video => {
    const newId = `v-${Date.now()}`;
    const newVideo: Video = {
      ...newVideoData,
      id: newId,
      views: '1',
      viewsCount: 1,
      uploadedAt: 'Just now',
      likes: 1,
      likesFormatted: '1',
      comments: []
    };

    setVideos(prev => [newVideo, ...prev]);
    return newVideo;
  };

  const createPlaylist = (title: string, description: string): Playlist => {
    const newPl: Playlist = {
      id: `pl-${Date.now()}`,
      title,
      description,
      thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
      videoIds: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPlaylists(prev => [newPl, ...prev]);
    return newPl;
  };

  const addVideoToPlaylist = (playlistId: string, videoId: string) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId && !p.videoIds.includes(videoId)) {
        return { ...p, videoIds: [...p.videoIds, videoId] };
      }
      return p;
    }));
  };

  const removeVideoFromPlaylist = (playlistId: string, videoId: string) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId) {
        return { ...p, videoIds: p.videoIds.filter(id => id !== videoId) };
      }
      return p;
    }));
  };

  const addComment = (videoId: string, commentText: string) => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: `c-${Date.now()}`,
      author: 'You (XTube User)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      text: commentText,
      likes: 0,
      timestamp: 'Just now'
    };

    setVideos(prev => prev.map(v => {
      if (v.id === videoId) {
        return { ...v, comments: [newComment, ...v.comments] };
      }
      return v;
    }));

    if (activeVideo && activeVideo.id === videoId) {
      setActiveVideo({
        ...activeVideo,
        comments: [newComment, ...activeVideo.comments]
      });
    }
  };

  const likeComment = (videoId: string, commentId: string) => {
    const updateCommentList = (comments: Comment[]): Comment[] => {
      return comments.map(c => {
        if (c.id === commentId) {
          const isLiked = !c.isLiked;
          return {
            ...c,
            likes: isLiked ? c.likes + 1 : c.likes - 1,
            isLiked
          };
        }
        if (c.replies) {
          return { ...c, replies: updateCommentList(c.replies) };
        }
        return c;
      });
    };

    setVideos(prev => prev.map(v => {
      if (v.id === videoId) {
        return { ...v, comments: updateCommentList(v.comments) };
      }
      return v;
    }));

    if (activeVideo && activeVideo.id === videoId) {
      setActiveVideo({
        ...activeVideo,
        comments: updateCommentList(activeVideo.comments)
      });
    }
  };

  const addSearchHistory = (q: string) => {
    if (!q.trim()) return;
    setSearchHistory(prev => [q, ...prev.filter(item => item.toLowerCase() !== q.toLowerCase())].slice(0, 10));
  };

  const clearSearchHistory = () => setSearchHistory([]);

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <XTubeContext.Provider
      value={{
        activeView,
        setActiveView,
        activeVideo,
        playVideo,
        closeVideo,
        activeChannelId,
        openChannel,
        activePlaylistId,
        openPlaylist,
        videos,
        shorts,
        playlists,
        subscriptions,
        toggleSubscribe,
        isSubscribed,
        watchHistory,
        addToHistory,
        clearHistory,
        removeFromHistory,
        watchLater,
        toggleWatchLater,
        isInWatchLater,
        likedVideos,
        toggleLikeVideo,
        toggleDislikeVideo,
        uploadVideo,
        createPlaylist,
        addVideoToPlaylist,
        removeVideoFromPlaylist,
        addComment,
        likeComment,
        miniPlayerVideo,
        setMiniPlayerVideo,
        isMiniPlayerOpen,
        setIsMiniPlayerOpen,
        searchQuery,
        setSearchQuery,
        searchHistory,
        addSearchHistory,
        clearSearchHistory,
        activeCategory,
        setActiveCategory,
        sidebarCollapsed,
        setSidebarCollapsed,
        theme,
        toggleTheme,
        notifications,
        markNotificationsAsRead,
        uploadModalOpen,
        setUploadModalOpen,
        voiceSearchModalOpen,
        setVoiceSearchModalOpen,
        channelsMap
      }}
    >
      {children}
    </XTubeContext.Provider>
  );
};

export const useXTube = () => {
  const context = useContext(XTubeContext);
  if (!context) throw new Error('useXTube must be used within an XTubeProvider');
  return context;
};
