import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Star, Signal, MessageCircle, Search } from 'lucide-react';
import { useFollowStore } from '../lib/followStore';
import NavigationBar from '../components/NavigationBar';

const CommunityPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { actions: followActions } = useFollowStore();

  const analysts = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
      type: "Top Analyst",
      stats: {
        signals: 1234,
        followers: "23.5K",
        success: "95%"
      }
    },
    {
      id: 2,
      name: "Michael Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces",
      type: "Signal Expert",
      stats: {
        signals: 856,
        followers: "12.1K",
        success: "92%"
      }
    },
    {
      id: 3,
      name: "Emma Wilson",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces",
      type: "Rising Star",
      stats: {
        signals: 432,
        followers: "8.9K",
        success: "89%"
      }
    }
  ];

  const filteredAnalysts = analysts.filter(analyst =>
    analyst.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="p-4 flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Community</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="p-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search analysts..."
            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
        </div>
      </div>

      {/* Stats Overview */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-slate-400">Members</span>
            </div>
            <div className="text-lg font-bold">45.2K</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Signal className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-slate-400">Signals</span>
            </div>
            <div className="text-lg font-bold">2.5K</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <MessageCircle className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-slate-400">Active</span>
            </div>
            <div className="text-lg font-bold">1.2K</div>
          </div>
        </div>
      </div>

      {/* Top Analysts */}
      <div className="px-4">
        <h2 className="text-lg font-bold mb-4">Top Analysts</h2>
        <div className="space-y-4">
          {filteredAnalysts.map((analyst) => (
            <div 
              key={analyst.id}
              onClick={() => navigate(`/analyst/${analyst.id}`)}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 cursor-pointer hover:bg-slate-800/70 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full ring-2 bg-gradient-to-r from-pink-500 to-purple-600 p-0.5">
                    <img 
                      src={analyst.image}
                      alt={analyst.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                    <Star className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div>
                  <div className="font-medium">{analyst.name}</div>
                  <div className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-block mt-1">
                    {analyst.type}
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-slate-400">{analyst.stats.signals} signals</span>
                    <span className="text-sm text-slate-400">{analyst.stats.followers} followers</span>
                    <span className="text-sm text-emerald-400">{analyst.stats.success} success</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Bar */}
      <NavigationBar onQuickAction={() => navigate('/create-signal')} />
    </div>
  );
};

export default CommunityPage;