import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Bell, Settings, Users, Signal, TrendingUp, Award, Shield, ChevronRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';
import { useAuthStore } from '../lib/store';
import ReputationPointsInfo from '../components/profile/ReputationPointsInfo';
import { getUserBadges } from '../lib/reputationSystem';

const MyPersonalPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [showPointsInfo, setShowPointsInfo] = useState(false);
  
  const badges = getUserBadges().filter(badge => badge.earned);

  const stats = {
    signals: {
      total: 156,
      success: '92%',
      profit: '+234%'
    },
    followers: {
      total: '23.5K',
      active: '12.3K',
      growth: '+15%'
    }
  };

  const recentSignals = [
    {
      id: 1,
      pair: 'BTC/USDT',
      type: 'LONG',
      profit: '+12.5%',
      time: '2h ago',
      status: 'Active'
    },
    {
      id: 2,
      pair: 'ETH/USDT',
      type: 'SHORT',
      profit: '+8.3%',
      time: '5h ago',
      status: 'Completed'
    }
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white pb-20">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold">My Profile</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/notifications')} className="p-2 rounded-full hover:bg-slate-800/50">
                <Bell className="w-5 h-5 text-slate-400" />
              </button>
              <button onClick={() => navigate('/settings')} className="p-2 rounded-full hover:bg-slate-800/50">
                <Settings className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full ring-2 bg-gradient-to-r from-pink-500 to-purple-600 p-0.5">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=faces"
                  alt={user?.email}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold">{user?.email || 'User'}</h2>
              <div className="flex items-center gap-2 mt-1">
                {badges.length > 0 ? (
                  badges.slice(0, 2).map((badge) => (
                    <div key={badge.id} className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      {badge.name}
                    </div>
                  ))
                ) : (
                  <div className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-block">
                    Trader
                  </div>
                )}
                
                {badges.length > 2 && (
                  <div className="text-xs text-slate-400">+{badges.length - 2} more</div>
                )}
              </div>
            </div>
          </div>

          {/* Reputation Points */}
          <div className="mt-4">
            <ReputationPointsInfo compact={true} />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-1">
                <Signal className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-slate-400">Signals</span>
              </div>
              <div className="text-lg font-bold">{stats.signals.total}</div>
              <div className="text-xs text-emerald-400">{stats.signals.success} success</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-purple-500" />
                <span className="text-xs text-slate-400">Followers</span>
              </div>
              <div className="text-lg font-bold">{stats.followers.total}</div>
              <div className="text-xs text-emerald-400">{stats.followers.growth} this month</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-slate-400">Profit</span>
              </div>
              <div className="text-lg font-bold text-emerald-500">{stats.signals.profit}</div>
              <div className="text-xs text-emerald-400">All time</div>
            </div>
          </div>
        </div>

        {/* Achievements & Badges */}
        <div className="px-4 mb-4">
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => navigate('/achievements')}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 flex items-center justify-between hover:bg-slate-800/70 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-pink-500" />
                <span className="font-medium">Achievements</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
            
            <button 
              onClick={() => navigate('/badges')}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 flex items-center justify-between hover:bg-slate-800/70 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-purple-500" />
                <span className="font-medium">Badges</span>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Recent Signals */}
        <div className="p-4">
          <h3 className="text-lg font-bold mb-4">Recent Signals</h3>
          <div className="space-y-3">
            {recentSignals.map((signal) => (
              <div 
                key={signal.id}
                className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{signal.pair}</div>
                    <div className="text-sm text-slate-400">{signal.time}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 inline-block">
                      {signal.type}
                    </div>
                    <div className="text-emerald-500 font-medium mt-1">{signal.profit}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <NavigationBar onQuickAction={() => navigate('/create-signal')} />
      </div>
    </PageTransition>
  );
};

export default MyPersonalPage;