import React, { useState } from 'react';
import { Award, Star, Users, TrendingUp, MessageCircle, ChevronRight, Gift } from 'lucide-react';
import { getUserAchievements, Achievement } from '../../lib/reputationSystem';

interface AchievementsPanelProps {
  onClose?: () => void;
}

// Move getIconComponent outside of components to make it accessible to both
const getIconComponent = (iconName: string, className: string) => {
  switch (iconName) {
    case 'award':
      return <Award className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    case 'signal':
      return <TrendingUp className={className} />;
    case 'message-circle':
      return <MessageCircle className={className} />;
    default:
      return <Award className={className} />;
  }
};

const AchievementsPanel: React.FC<AchievementsPanelProps> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'points' | 'invite' | 'trading' | 'community'>('all');
  
  const achievements = getUserAchievements();
  
  // Filter achievements by category
  const filteredAchievements = activeCategory === 'all' 
    ? achievements 
    : achievements.filter(achievement => achievement.category === activeCategory);
  
  // Calculate total earned tokens
  const totalEarned = achievements
    .filter(a => a.completed)
    .reduce((sum, a) => sum + a.reward, 0);
  
  return (
    <div className="bg-slate-900 min-h-screen text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-pink-500" />
            <h1 className="text-lg font-bold">Achievements</h1>
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
      
      {/* Tokens Earned */}
      <div className="p-4">
        <div className="bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-xl p-4 border border-pink-500/30">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-300">Total Tokens Earned</div>
              <div className="text-2xl font-bold">{totalEarned.toLocaleString()} TRADERATE</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Category Tabs */}
      <div className="px-4 pb-4">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-pink-500 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveCategory('points')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeCategory === 'points'
                ? 'bg-pink-500 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <Award className="w-4 h-4" />
            Points
          </button>
          <button
            onClick={() => setActiveCategory('invite')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeCategory === 'invite'
                ? 'bg-pink-500 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <Users className="w-4 h-4" />
            Invites
          </button>
          <button
            onClick={() => setActiveCategory('trading')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeCategory === 'trading'
                ? 'bg-pink-500 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Trading
          </button>
          <button
            onClick={() => setActiveCategory('community')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
              activeCategory === 'community'
                ? 'bg-pink-500 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            Community
          </button>
        </div>
      </div>
      
      {/* Achievements List */}
      <div className="p-4 space-y-4">
        {filteredAchievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  );
};

interface AchievementCardProps {
  achievement: Achievement;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  const progressPercentage = Math.min(100, (achievement.currentProgress / achievement.requirement) * 100);
  
  // Get color based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'points':
        return {
          bg: 'bg-blue-500/10',
          text: 'text-blue-500',
          progress: 'bg-blue-500'
        };
      case 'invite':
        return {
          bg: 'bg-purple-500/10',
          text: 'text-purple-500',
          progress: 'bg-purple-500'
        };
      case 'trading':
        return {
          bg: 'bg-emerald-500/10',
          text: 'text-emerald-500',
          progress: 'bg-emerald-500'
        };
      case 'community':
        return {
          bg: 'bg-amber-500/10',
          text: 'text-amber-500',
          progress: 'bg-amber-500'
        };
      default:
        return {
          bg: 'bg-pink-500/10',
          text: 'text-pink-500',
          progress: 'bg-pink-500'
        };
    }
  };
  
  const colors = getCategoryColor(achievement.category);
  
  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border ${
      achievement.completed 
        ? 'border-emerald-500/30 bg-emerald-500/5' 
        : 'border-slate-700/50'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${colors.bg}`}>
          {getIconComponent(achievement.icon, `w-6 h-6 ${colors.text}`)}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-medium">{achievement.name}</h3>
              {achievement.completed && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                  Completed
                </span>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-pink-500">
                {achievement.reward.toLocaleString()} TRT
              </div>
            </div>
          </div>
          
          <p className="text-sm text-slate-400 mt-1">{achievement.description}</p>
          
          {!achievement.completed && (
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Progress</span>
                <span className="text-slate-400">
                  {achievement.currentProgress} / {achievement.requirement}
                </span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${colors.progress} rounded-full`}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AchievementsPanel;