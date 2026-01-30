import React, { useState } from 'react';
import { Sparkles, Send, Loader2, ArrowRight } from 'lucide-react';
import { getCreatorRecommendation } from '../services/geminiService';
import { MoodResponse } from '../types';

const MoodAssistant: React.FC = () => {
  const [mood, setMood] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MoodResponse | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setIsLoading(true);
    setResult(null);
    const response = await getCreatorRecommendation(mood);
    setResult(response);
    setIsLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-12 bg-gradient-to-br from-blue-50 to-indigo-50 border-y border-blue-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3 h-3" />
          AI Powered
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Not sure what to watch?
        </h2>
        <p className="text-slate-600 mb-8 max-w-lg mx-auto">
          Tell our AI how you're feeling (e.g., "I had a bad day and want to laugh" or "I want to get fit"), and we'll suggest the perfect creator.
        </p>

        <form onSubmit={handleSearch} className="relative max-w-xl mx-auto mb-8">
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="Describe your mood..."
            className="w-full pl-6 pr-32 py-4 rounded-2xl border-2 border-transparent bg-white shadow-xl shadow-blue-900/5 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all text-lg"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !mood.trim()}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Find <Send className="w-4 h-4" /></>}
          </button>
        </form>

        {result && (
          <div className="animate-fade-in-up bg-white rounded-2xl p-6 shadow-lg max-w-xl mx-auto border border-blue-100 text-left">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Top Recommendation</h3>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h4 className="text-xl font-bold text-slate-900 mb-2">{result.suggestion}</h4>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {result.reason}
                </p>
                {result.creatorId && (
                  <button className="text-blue-600 font-semibold hover:text-blue-800 inline-flex items-center gap-1 group">
                    View Profile <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MoodAssistant;
