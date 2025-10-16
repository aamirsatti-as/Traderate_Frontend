import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Crown, 
  Trophy,
  ArrowLeft,
  TrendingUp,
  Users,
  Filter,
  Search
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';

const LeaderboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('swipers');
  const [timeframe, setTimeframe] = useState('24h');

  const leaderboardData = {
    swipers: [
      { rank: 1, name: "Sarah Miller", accuracy: "96.8%", profit: "+458.2%", followers: "12.5K", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=faces" },
      { rank: 2, name: "John Doe", accuracy: "95.2%", profit: "+412.7%", followers: "10.2K", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=faces" },
      { rank: 3, name: "Emma Wilson", accuracy: "94.5%", profit: "+389.4%", followers: "9.8K", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=48&h=48&fit=crop&crop=faces" }
    ],
    analysts: [
      { rank: 1, name: "Michael Chen", accuracy: "98.2%", profit: "+512.4%", followers: "25.3K", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&crop=faces" },
      { rank: 2, name: "Lisa Wang", accuracy: "97.1%", profit: "+486.9%", followers: "22.1K", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=faces" },
      { rank: 3, name: "David Kim", accuracy: "96.8%", profit: "+452.3%", followers: "20.8K", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=faces" }
    ],
    traders: [
      { rank: 1, name: "Alex Thompson", accuracy: "94.7%", profit: "+625.8%", followers: "18.4K", img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=48&h=48&fit=crop&crop=faces" },
      { rank: 2, name: "Maria Garcia", accuracy: "93.9%", profit: "+589.2%", followers: "16.7K", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=48&h=48&fit=crop&crop=faces" },
      { rank: 3, name: "James Wilson", accuracy: "93.2%", profit: "+547.6%", followers: "15.9K", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=48&h=48&fit=crop&crop=faces" }
    ],
    investors: [
      { rank: 1, name: "Robert Zhang", accuracy: "97.5%", profit: "+892.3%", followers: "45.2K", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=faces" },
      { rank: 2, name: "Sophie Anderson", accuracy: "96.8%", profit: "+845.7%", followers: "42.8K", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=48&h=48&fit=crop&crop=faces" },
      { rank: 3, name: "William Lee", accuracy: "96.2%", profit: "+812.4%", followers: "40.1K", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=48&h=48&fit=crop&crop=faces" }
    ]
  };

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
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                <h1 className="text-lg font-bold">Leaderboard</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors">
                <Search className="w-5 h-5 text-slate-400" />
              </button>
              <button className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors">
                <Filter className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="px-4 pb-4">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar">
              {[
                { id: 'swipers', label: 'Swipers' },
                { id: 'analysts', label: 'Analysts' },
                { id: 'traders', label: 'Traders' },
                { id: 'investors', label: 'Investors' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg shadow-purple-500/30'
                      : 'bg-slate-800/50 hover:bg-slate-700/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Timeframe Selection */}
        <div className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {['24h', '7d', '30d', 'All'].map((time) => (
              <button
                key={time}
                onClick={() => setTimeframe(time)}
                className={`px-4 py-1 rounded-full text-xs transition-all ${
                  timeframe === time
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="px-4 mb-6">
          <div className="flex justify-center items-end gap-4">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16">
                <img src={leaderboardData[activeTab][1].img} alt="2nd" className="w-full h-full rounded-full object-cover border-2 border-slate-700" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-slate-400 to-slate-500 rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </div>
              </div>
              <div className="h-24 w-20 mt-2 bg-slate-800/50 rounded-t-lg flex items-end justify-center">
                <div className="text-slate-400 text-sm mb-2">{leaderboardData[activeTab][1].profit}</div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="flex flex-col items-center -mt-4">
              <Crown className="w-8 h-8 text-yellow-500 mb-2" />
              <div className="relative w-20 h-20">
                <img src={leaderboardData[activeTab][0].img} alt="1st" className="w-full h-full rounded-full object-cover border-2 border-yellow-500" />
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
              </div>
              <div className="h-32 w-24 mt-2 bg-slate-800/50 rounded-t-lg flex items-end justify-center">
                <div className="text-yellow-500 text-sm mb-2">{leaderboardData[activeTab][0].profit}</div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16">
                <img src={leaderboardData[activeTab][2].img} alt="3rd" className="w-full h-full rounded-full object-cover border-2 border-slate-700" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-amber-700 to-amber-800 rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
              </div>
              <div className="h-20 w-20 mt-2 bg-slate-800/50 rounded-t-lg flex items-end justify-center">
                <div className="text-slate-400 text-sm mb-2">{leaderboardData[activeTab][2].profit}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Rankings */}
        <div className="px-4">
          <div className="space-y-3">
            {leaderboardData[activeTab].map((user, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={user.img} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                      index === 1 ? 'bg-gradient-to-r from-slate-400 to-slate-500' :
                      'bg-gradient-to-r from-amber-700 to-amber-800'
                    }`}>
                      {user.rank}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{user.name}</div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{user.accuracy} Success</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {user.followers}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-500 font-medium">{user.profit}</div>
                    <div className="text-xs text-emerald-400">Profit</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Bar */}
        <NavigationBar onQuickAction={() => {}} />
      </div>
    </PageTransition>
  );
};

export default LeaderboardPage;