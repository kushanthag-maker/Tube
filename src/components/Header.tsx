import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, Search, Mic, Video as VideoIcon, Bell, User, Sun, Moon, 
  Sparkles, Clock, Trash2, Check, ExternalLink, Plus, LogOut, Settings 
} from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const Header: React.FC = () => {
  const { 
    searchQuery, setSearchQuery, searchHistory, addSearchHistory, clearSearchHistory,
    setSidebarCollapsed, theme, toggleTheme, notifications, markNotificationsAsRead,
    setUploadModalOpen, setVoiceSearchModalOpen, setActiveView, openChannel, playVideo, videos
  } = useXTube();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter(n => !n.read).length;

  // Handle outside clicks for search dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch AI search suggestions when typing
  useEffect(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) {
      setAiSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoadingSuggestions(true);
      try {
        const res = await fetch('/api/gemini/search-suggestions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: searchQuery })
        });
        const data = await res.json();
        if (data.suggestions && Array.isArray(data.suggestions)) {
          setAiSuggestions(data.suggestions);
        }
      } catch (err) {
        console.error('Failed to load AI suggestions:', err);
      } finally {
        setIsLoadingSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      addSearchHistory(searchQuery.trim());
      setActiveView('search');
      setIsSearchFocused(false);
    }
  };

  const handleSelectSuggestion = (text: string) => {
    setSearchQuery(text);
    addSearchHistory(text);
    setActiveView('search');
    setIsSearchFocused(false);
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-14 px-4 bg-white dark:bg-[#0f0f0f] border-b border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 transition-colors">
      
      {/* Left: Menu & Brand Logo */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSidebarCollapsed(prev => !prev)}
          className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div 
          onClick={() => { setActiveView('home'); setSearchQuery(''); }}
          className="flex items-center gap-1.5 cursor-pointer select-none group"
        >
          <div className="relative flex items-center justify-center w-8 h-6 bg-red-600 rounded-lg group-hover:scale-105 transition-transform shadow-md shadow-red-600/30">
            <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[8px] border-l-white ml-0.5" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-white flex items-center gap-1">
            XTube <span className="text-[10px] uppercase tracking-wider font-semibold bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded border border-red-200 dark:border-red-900">PRO</span>
          </span>
        </div>
      </div>

      {/* Middle: Search Bar with Autocomplete & Voice Search */}
      <div className="flex-1 max-w-2xl mx-4" ref={searchRef}>
        <div className="relative flex items-center">
          <form onSubmit={handleSearchSubmit} className="flex items-center flex-1">
            <div className={`flex items-center flex-1 h-10 px-3 bg-zinc-50 dark:bg-zinc-900 border rounded-l-full ${isSearchFocused ? 'border-blue-500 shadow-sm' : 'border-zinc-300 dark:border-zinc-700'}`}>
              <Search className={`w-4 h-4 mr-2 text-zinc-400 ${isSearchFocused ? 'text-blue-500' : ''}`} />
              <input
                type="text"
                placeholder="Search XTube videos, creators, music..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-transparent text-sm focus:outline-none text-zinc-900 dark:text-zinc-100 placeholder-zinc-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                  &times;
                </button>
              )}
            </div>

            <button
              type="submit"
              className="flex items-center justify-center h-10 px-5 bg-zinc-100 dark:bg-zinc-800 border border-l-0 border-zinc-300 dark:border-zinc-700 rounded-r-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Voice Search Button */}
          <button
            onClick={() => setVoiceSearchModalOpen(true)}
            className="ml-2 p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors flex-shrink-0"
            title="Search with voice"
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Search Autocomplete & History Dropdown */}
        {isSearchFocused && (
          <div className="absolute top-12 w-full max-w-2xl bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl overflow-hidden z-50 text-sm">
            {/* AI Search Suggestions */}
            {aiSuggestions.length > 0 && (
              <div className="p-2 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-purple-600 dark:text-purple-400">
                  <Sparkles className="w-3.5 h-3.5" /> AI Search Suggestions
                </div>
                {aiSuggestions.map((sug, i) => (
                  <div
                    key={i}
                    onClick={() => handleSelectSuggestion(sug)}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer text-zinc-800 dark:text-zinc-200"
                  >
                    <Search className="w-4 h-4 text-zinc-400" />
                    <span>{sug}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Recent Search History */}
            {searchHistory.length > 0 && (
              <div className="p-2">
                <div className="flex items-center justify-between px-3 py-1 text-xs font-semibold text-zinc-500">
                  <span>Recent Searches</span>
                  <button 
                    onClick={clearSearchHistory}
                    className="hover:underline text-xs text-red-500 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                </div>
                {searchHistory.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectSuggestion(item)}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer text-zinc-800 dark:text-zinc-200"
                  >
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span className="flex-1">{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls: Create Video, Theme Toggle, Notifications, Profile */}
      <div className="flex items-center gap-2">
        {/* Create / Upload Video */}
        <button
          onClick={() => setUploadModalOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors"
          title="Create or Upload Video"
        >
          <Plus className="w-4 h-4 text-red-500" />
          <span className="hidden md:inline">Create</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-zinc-700" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotificationsDropdown(!showNotificationsDropdown);
              markNotificationsAsRead();
            }}
            className="relative p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-600 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotificationsDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-2xl p-3 z-50 text-sm">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-100 dark:border-zinc-800">
                <span className="font-bold text-zinc-900 dark:text-white">Notifications</span>
                <span className="text-xs text-zinc-500">Latest updates</span>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      const v = videos.find(vid => vid.id === notif.videoId);
                      if (v) playVideo(v);
                      setShowNotificationsDropdown(false);
                    }}
                    className="flex gap-3 p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
                  >
                    <img src={notif.avatar} alt={notif.channelName} className="w-9 h-9 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-2">{notif.title}</p>
                      <span className="text-[10px] text-zinc-500">{notif.channelName} • {notif.time}</span>
                    </div>
                    <img src={notif.thumbnail} alt="" className="w-12 h-8 rounded object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-red-500 text-white font-bold text-xs ring-2 ring-red-500/30 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-[#1f1f1f] border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-2xl p-2 z-50 text-sm">
              <div className="flex items-center gap-3 p-3 border-b border-zinc-100 dark:border-zinc-800">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
                  alt="User" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white">User Account</h4>
                  <p className="text-xs text-zinc-500">@user_xtube_studio</p>
                </div>
              </div>

              <div className="py-2 space-y-1">
                <button
                  onClick={() => { openChannel('xtubestudio'); setShowProfileDropdown(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                >
                  <User className="w-4 h-4 text-zinc-500" />
                  <span>Your Channel</span>
                </button>
                <button
                  onClick={() => { setUploadModalOpen(true); setShowProfileDropdown(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                >
                  <VideoIcon className="w-4 h-4 text-red-500" />
                  <span>XTube Studio</span>
                </button>
                <button
                  onClick={() => { toggleTheme(); setShowProfileDropdown(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-500" />}
                  <span>Appearance: {theme === 'dark' ? 'Dark' : 'Light'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
