import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import MoodAssistant from './components/MoodAssistant';
import CreatorCard from './components/CreatorCard';
import { CREATORS } from './constants';
import { Genre } from './types';
import { Filter, Star, PlayCircle } from 'lucide-react';

function App() {
  const [activeGenre, setActiveGenre] = useState<Genre | 'All'>('All');

  const filteredCreators = useMemo(() => {
    if (activeGenre === 'All') return CREATORS;
    return CREATORS.filter(c => c.genre === activeGenre);
  }, [activeGenre]);

  const genres = ['All', ...Object.values(Genre)];

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Navbar />
      
      {/* Hero Section */}
      <header className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/tech/1600/600" 
            className="w-full h-full object-cover opacity-20" 
            alt="Background"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/30 border border-blue-500/50 text-blue-200 text-sm font-medium mb-6 backdrop-blur-sm">
            <Star className="w-3 h-3 fill-current" /> The Rotten Tomatoes for YouTube
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Who is truly <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Number One?</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Discover rankings, stats, and best hits of your favorite Indian content creators across 6 major genres.
          </p>
          <div className="flex gap-4">
              <button 
                onClick={(e) => scrollToSection(e, 'rankings')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-blue-900/50 flex items-center gap-2 cursor-pointer"
              >
                Explore Rankings
              </button>
              <button 
                onClick={(e) => scrollToSection(e, 'ai-assistant')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <PlayCircle className="w-5 h-5" /> Mood Matcher
              </button>
          </div>
        </div>
      </header>

      {/* AI Feature */}
      <MoodAssistant />

      {/* Main Content */}
      <main id="categories" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2" id="rankings">
                Top Creators <span className="text-slate-400 text-lg font-normal">({filteredCreators.length})</span>
              </h2>
              <p className="text-slate-500 text-sm mt-1">Sorted by popularity and engagement</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 max-w-full no-scrollbar">
              <Filter className="w-5 h-5 text-slate-400 hidden md:block" />
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => setActiveGenre(g as Genre | 'All')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                    activeGenre === g 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>

        {filteredCreators.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No creators found in this category yet.</p>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-900 font-bold text-xl mb-4">Creatorspedia</p>
            <p className="text-slate-500 text-sm">
              © 2024 Creatorspedia. All rights reserved. Data sourced from public YouTube statistics.
            </p>
        </div>
      </footer>
    </div>
  );
}

export default App;