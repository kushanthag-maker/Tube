import React, { useState, useEffect } from 'react';
import { Mic, X, Sparkles } from 'lucide-react';
import { useXTube } from '../context/XTubeContext';

export const VoiceSearchModal: React.FC = () => {
  const { voiceSearchModalOpen, setVoiceSearchModalOpen, setSearchQuery, setActiveView, addSearchHistory } = useXTube();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    if (voiceSearchModalOpen) {
      setIsListening(true);
      setTranscript('Listening for video topic...');

      // Web Speech API recognition if available, else simulated sample speech phrases
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onresult = (event: any) => {
          const current = event.resultIndex;
          const text = event.results[current][0].transcript;
          setTranscript(text);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        try {
          recognition.start();
        } catch (e) {
          console.error(e);
        }

        return () => recognition.abort();
      } else {
        // Simulation mode for browsers without SpeechRecognition
        const samples = [
          'React 19 Server Actions masterclass',
          'Future AI Hardware 2026',
          'Quantum Physics spacetime',
          'Lofi Girl chill beats 4K'
        ];
        const randomSample = samples[Math.floor(Math.random() * samples.length)];

        const timer = setTimeout(() => {
          setTranscript(randomSample);
          setIsListening(false);
        }, 2200);

        return () => clearTimeout(timer);
      }
    }
  }, [voiceSearchModalOpen]);

  if (!voiceSearchModalOpen) return null;

  const handleApply = () => {
    if (transcript && transcript !== 'Listening for video topic...') {
      setSearchQuery(transcript);
      addSearchHistory(transcript);
      setActiveView('search');
    }
    setVoiceSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#1a1a1a] border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-sm p-6 text-center text-zinc-900 dark:text-white shadow-2xl relative">
        <button 
          onClick={() => setVoiceSearchModalOpen(false)}
          className="absolute top-4 right-4 p-1 text-zinc-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold mb-6">Search XTube with Voice</h3>

        {/* Animated Microphone Circle */}
        <div className="relative flex items-center justify-center w-24 h-24 mx-auto mb-6">
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-red-600/30 animate-ping" />
          )}
          <div className={`relative flex items-center justify-center w-20 h-20 rounded-full ${isListening ? 'bg-red-600 shadow-xl shadow-red-600/50' : 'bg-zinc-800'} text-white transition-all`}>
            <Mic className="w-8 h-8" />
          </div>
        </div>

        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 min-h-[40px] px-2 flex items-center justify-center">
          &quot;{transcript}&quot;
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              setIsListening(true);
              setTranscript('Listening...');
            }}
            className="px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold hover:bg-zinc-200"
          >
            Try Again
          </button>

          <button
            onClick={handleApply}
            className="px-6 py-2 rounded-full bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-md shadow-red-600/30"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};
