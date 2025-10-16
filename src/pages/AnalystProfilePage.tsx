import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Users, Signal, BarChart2, Share2 } from 'lucide-react';
import ChartSection from '../components/dashboard/ChartSection';
import SignalDetailsSection from '../components/dashboard/SignalDetailsSection';
import ShareModal from '../components/ShareModal';
import { useFollowStore } from '../lib/followStore';

const AnalystProfilePage = () => {
  const { analystId } = useParams();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);
  const { actions: followActions } = useFollowStore();

  const analyst = {
    id: 1,
    name: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
    type: "Top Analyst",
    stats: {
      signals: 1234,
      followers: "23.5K",
      success: "95%",
      profit: "+234%"
    }
  };

  const handleFollow = () => {
    followActions.toggleFollow(analyst.id);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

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
          <h1 className="text-lg font-bold">Analyst Profile</h1>
        </div>
      </div>

      {/* Profile Header */}
      <div className="p-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full ring-2 bg-gradient-to-r from-pink-500 to-purple-600 p-0.5">
              <img 
                src={analyst.image}
                alt={analyst.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
              <Star className="w-4 h-4 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">{analyst.name}</h2>
            <div className="text-sm px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-block mt-1">
              {analyst.type}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Signal className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-slate-400">Signals</span>
            </div>
            <div className="text-lg font-bold">{analyst.stats.signals}</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-purple-500" />
              <span className="text-xs text-slate-400">Followers</span>
            </div>
            <div className="text-lg font-bold">{analyst.stats.followers}</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <BarChart2 className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-slate-400">Success</span>
            </div>
            <div className="text-lg font-bold text-emerald-500">{analyst.stats.success}</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleFollow}
            className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Follow Analyst
          </button>
          <button
            onClick={handleShare}
            className="w-12 h-12 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center hover:bg-slate-700/50 transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Latest Signal */}
      <div className="mt-4">
        <div className="px-6 mb-4">
          <h3 className="text-lg font-bold">Latest Signal</h3>
        </div>
        <ChartSection 
          signalId={`${analyst.id}-latest`}
          priceLines={{
            takeProfit: 48500,
            stopLoss: 42500,
            currentPrice: 45000
          }}
        />
        <SignalDetailsSection 
          analyst={analyst}
          onSignalClick={(id) => console.log('Signal clicked:', id)}
        />
      </div>

      {showShareModal && (
        <ShareModal 
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          signalDetails={{
            pair: "BTC/USDT",
            type: "LONG",
            entry: "$45,000",
            takeProfit: "$48,500",
            stopLoss: "$42,500",
            consensus: "89%"
          }}
        />
      )}
    </div>
  );
};

export default AnalystProfilePage;