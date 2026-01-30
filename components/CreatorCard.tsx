import React, { useState } from 'react';
import { Creator } from '../types';
import { Youtube, Instagram, Trophy, TrendingUp } from 'lucide-react';

interface CreatorCardProps {
  creator: Creator;
}

const CreatorCard: React.FC<CreatorCardProps> = ({ creator }) => {
  const [imgError, setImgError] = useState(false);
  
  // Extract handle without @ for the API
  const handle = creator.handle.replace('@', '');
  
  // Use unavatar.io to fetch the YouTube profile picture dynamically
  const avatarUrl = `https://unavatar.io/youtube/${handle}`;
  // Fallback to the consistent random image if the avatar fetch fails
  const fallbackUrl = `https://picsum.photos/seed/${creator.avatarSeed}/400/300`;

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col h-full relative">
      
      {/* Rank Badge */}
      <div className="absolute top-3 left-3 z-10 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-slate-700">
        #{creator.rank}
      </div>

      {creator.trending && (
        <div className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-md">
          <TrendingUp className="w-3 h-3" /> Hot
        </div>
      )}

      {/* Image Header - Increased height for better portrait visibility */}
      <div className="h-56 overflow-hidden bg-slate-100 relative">
        <img 
          src={imgError ? fallbackUrl : avatarUrl}
          onError={() => setImgError(true)}
          alt={creator.name} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-3 left-3 text-white">
          <h3 className="font-bold text-lg leading-tight text-shadow">{creator.name}</h3>
          <p className="text-slate-300 text-xs">{creator.handle}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md font-medium border border-blue-100">
            {creator.genre}
          </span>
          <div className="flex items-center text-slate-700 text-sm font-semibold">
            <span className="text-slate-400 mr-1 font-normal">Subs:</span> {creator.subscribers}
          </div>
        </div>

        <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-grow">
          {creator.bio}
        </p>

        <div className="border-t border-slate-100 pt-3 mt-auto">
          <div className="flex items-start gap-2 mb-3">
            <Trophy className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] uppercase text-slate-400 font-bold">Best Hit</p>
              <p className="text-xs font-medium text-slate-800 line-clamp-1" title={creator.bestContent}>
                {creator.bestContent}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <a 
              href={creator.youtubeLink} 
              target="_blank" 
              rel="noreferrer"
              className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Youtube className="w-4 h-4" /> YouTube
            </a>
            {creator.instagramLink && (
              <a 
                href={creator.instagramLink} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorCard;
