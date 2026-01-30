import React from 'react';
import Logo from './Logo';
import { Search } from 'lucide-react';

const Navbar: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Logo />
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={(e) => scrollToSection(e, 'rankings')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors bg-transparent border-none cursor-pointer"
            >
              Rankings
            </button>
            <button 
              onClick={(e) => scrollToSection(e, 'categories')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors bg-transparent border-none cursor-pointer"
            >
              Genres
            </button>
            <button 
              onClick={(e) => scrollToSection(e, 'ai-assistant')}
              className="text-slate-600 hover:text-blue-600 font-medium transition-colors bg-transparent border-none cursor-pointer"
            >
              Mood Matcher
            </button>
          </div>

          <div className="flex items-center">
            <button className="p-2 text-slate-500 hover:text-blue-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;