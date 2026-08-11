import React, { useState } from 'react';
import { Upload, Sparkles, X, Loader2, CheckCircle, Video as VideoIcon, Image as ImageIcon } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const UploadModal: React.FC = () => {
  const { uploadModalOpen, setUploadModalOpen, uploadVideo, playVideo, channelsMap } = useXTube();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Tech');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [duration, setDuration] = useState('08:15');
  const [tagsInput, setTagsInput] = useState('');

  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiTopic, setAiTopic] = useState('');

  if (!uploadModalOpen) return null;

  // AI Details Generator call
  const handleGenerateWithAi = async () => {
    if (!aiTopic.trim()) return;

    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/gemini/generate-details', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: aiTopic, category })
      });
      const data = await res.json();
      if (data.details) {
        if (data.details.title) setTitle(data.details.title);
        if (data.details.description) setDescription(data.details.description);
        if (data.details.tags && Array.isArray(data.details.tags)) {
          setTagsInput(data.details.tags.join(', '));
        }
      }
    } catch (err) {
      console.error('Failed to generate AI video details:', err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
    }
  };

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setThumbnailUrl(url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fallbackVideo = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
    const fallbackThumb = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000';

    const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const createdVideo = uploadVideo({
      title: title || 'Untitled XTube Upload',
      description: description || 'Uploaded via XTube Studio.',
      videoUrl: videoUrl || fallbackVideo,
      thumbnailUrl: thumbnailUrl || fallbackThumb,
      duration: duration || '05:00',
      durationSeconds: 300,
      category,
      channel: channelsMap['xtubestudio'],
      tags
    });

    setUploadModalOpen(false);
    playVideo(createdVideo);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 text-zinc-900 dark:text-white shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <VideoIcon className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-bold">XTube Creator Studio Upload</h2>
          </div>
          <button 
            onClick={() => setUploadModalOpen(false)}
            className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          
          {/* Gemini AI Auto-Generator Bar */}
          <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> AI Creator Assistant (Gemini 3.6)
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter video topic, idea, or prompt..."
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
                className="flex-1 bg-white dark:bg-zinc-900 border border-purple-200 dark:border-purple-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-900 dark:text-white"
              />
              <button
                type="button"
                onClick={handleGenerateWithAi}
                disabled={isGeneratingAi || !aiTopic.trim()}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 disabled:opacity-50 transition-colors shadow-sm"
              >
                {isGeneratingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Auto-Fill Details</span>
              </button>
            </div>
          </div>

          {/* Video Title */}
          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1.5">Video Title *</label>
            <input
              type="text"
              required
              placeholder="Add a title that describes your video..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
            />
          </div>

          {/* Video Description */}
          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1.5">Description</label>
            <textarea
              rows={3}
              placeholder="Tell viewers about your video..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
            />
          </div>

          {/* Media Files: Video & Thumbnail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Upload Video File */}
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-4 text-center hover:border-red-500 transition-colors">
              <Upload className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Select MP4 Video File</p>
              <input 
                type="file" 
                accept="video/*" 
                onChange={handleFileUpload} 
                className="hidden" 
                id="video-upload-file" 
              />
              <label 
                htmlFor="video-upload-file"
                className="mt-2 inline-block px-3 py-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-xs font-bold cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-700"
              >
                Browse Video
              </label>
              {videoUrl && <p className="text-[10px] text-green-500 font-bold mt-2">✓ Video file attached</p>}
            </div>

            {/* Upload Thumbnail File */}
            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl p-4 text-center hover:border-red-500 transition-colors">
              <ImageIcon className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
              <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Thumbnail Image</p>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleThumbnailUpload} 
                className="hidden" 
                id="thumb-upload-file" 
              />
              <label 
                htmlFor="thumb-upload-file"
                className="mt-2 inline-block px-3 py-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-xs font-bold cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-700"
              >
                Browse Image
              </label>
              {thumbnailUrl && <p className="text-[10px] text-green-500 font-bold mt-2">✓ Thumbnail attached</p>}
            </div>

          </div>

          {/* Category & Duration */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-zinc-500 mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
              >
                <option value="Tech">Tech</option>
                <option value="Coding">Coding</option>
                <option value="Science">Science</option>
                <option value="Music">Music</option>
                <option value="Gaming">Gaming</option>
                <option value="AI">AI</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-zinc-500 mb-1.5">Duration (MM:SS)</label>
              <input
                type="text"
                placeholder="08:15"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white font-mono"
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500 mb-1.5">Search Tags (comma separated)</label>
            <input
              type="text"
              placeholder="e.g. React, AI, WebDev, 2026"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="px-5 py-2.5 rounded-full text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-colors"
            >
              Publish Video
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
