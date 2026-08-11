import React from 'react';
import { VideoCard } from './VideoCard';
import { useXTube } from '../context/XTubeContext';
import { Sparkles, PlaySquare } from 'lucide-react';

export const VideoGrid: React.FC = () => {
  const { videos, shorts, searchQuery, activeCategory, playVideo, activeView } = useXTube();

  // Filter videos by Category and Search Query
  const filteredVideos = videos.filter(video => {
    // Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = video.title.toLowerCase().includes(q);
      const matchDesc = video.description.toLowerCase().includes(q);
      const matchChannel = video.channel.name.toLowerCase().includes(q);
      const matchCat = video.category.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchChannel && !matchCat) return false;
    }

    // Category match
    if (activeCategory !== 'All') {
      if (activeCategory === 'Recently Uploaded') {
        return video.uploadedAt.includes('hour') || video.uploadedAt.includes('day') || video.uploadedAt.includes('now');
      }
      return video.category.toLowerCase() === activeCategory.toLowerCase();
    }

    return true;
  });

  return (
    <div className="p-4 sm:p-6 space-y-8">
      {/* Search Header Banner if filtering */}
      {searchQuery && (
        <div className="flex items-center gap-2 pb-2 border-b border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          <span>Search Results for &quot;<strong className="text-zinc-900 dark:text-white">{searchQuery}</strong>&quot;</span>
          <span className="text-xs bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">{filteredVideos.length} videos</span>
        </div>
      )}

      {/* Main Video Grid */}
      {filteredVideos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Sparkles className="w-12 h-12 text-zinc-400 mb-3" />
          <h3 className="text-lg font-bold text-zinc-800 dark:text-zinc-200">No videos found</h3>
          <p className="text-sm text-zinc-500 max-w-sm mt-1">
            Try adjusting your search query or category filter to discover more XTube content.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
          {filteredVideos.map((video, idx) => (
            <React.Fragment key={video.id}>
              <VideoCard video={video} />
              
              {/* Insert Shorts Row Banner after 3 videos */}
              {idx === 2 && (
                <div className="col-span-full py-4 my-2 border-y border-zinc-200 dark:border-zinc-800/80">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-red-600 text-white shadow-sm shadow-red-600/40">
                      <PlaySquare className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white">Shorts</h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {shorts.map(short => (
                      <div
                        key={short.id}
                        onClick={() => playVideo(short)}
                        className="group cursor-pointer relative aspect-[9/16] rounded-2xl overflow-hidden bg-zinc-900 shadow-sm hover:scale-105 transition-transform duration-300"
                      >
                        <img 
                          src={short.thumbnailUrl} 
                          alt={short.title} 
                          className="w-full h-full object-cover group-hover:opacity-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-3 flex flex-col justify-end">
                          <h4 className="text-xs font-bold text-white line-clamp-2 leading-tight drop-shadow">
                            {short.title}
                          </h4>
                          <span className="text-[10px] text-zinc-300 font-medium mt-1">
                            {short.views} views
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
