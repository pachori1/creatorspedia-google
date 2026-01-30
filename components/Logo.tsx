import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Approximating the Blue Hashtag Icon from the user's image */}
      <div className="relative w-8 h-8 flex items-center justify-center">
        <div className="absolute inset-0 bg-blue-600 rounded-lg transform rotate-6 opacity-20"></div>
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          className="w-8 h-8 text-blue-600"
          strokeWidth="3.5"
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M10 3L6 21" />
          <path d="M18 3L14 21" />
          <path d="M4 8H21" />
          <path d="M3 16H20" />
        </svg>
      </div>
      <span className="font-bold text-xl tracking-tight text-slate-900">
        Creators<span className="text-blue-600">pedia</span>
      </span>
    </div>
  );
};

export default Logo;
