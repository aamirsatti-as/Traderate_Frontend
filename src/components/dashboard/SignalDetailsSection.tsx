import React, { useState } from 'react';
import { ChevronRight, Star, ArrowUpCircle, ArrowDownCircle, Target, MessageCircle, Send, Users, TrendingUp, Clock } from 'lucide-react';

interface SignalDetailsSectionProps {
  analyst: {
    name: string;
    image: string;
    type: string;
    stats: {
      signals: number;
      followers: string;
      success: string;
    };
  };
  onSignalClick: (id: string) => void;
}

const SignalDetailsSection: React.FC<SignalDetailsSectionProps> = ({ analyst, onSignalClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Sample Telegram messages
  const telegramMessages = [
    {
      id: 1,
      user: {
        name: "Michael Chen",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=faces",
      },
      text: "Volume is picking up nicely on this setup 📈",
      time: "2m ago"
    },
    {
      id: 2,
      user: {
        name: "Emma Wilson",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=faces",
      },
      text: "RSI confirms the entry point, looking solid! 🎯",
      time: "5m ago"
    }
  ];

  const handleJoinGroup = () => {
    window.open('https://t.me/+your_group_link', '_blank');
  };

  return (
    <div className="w-full bg-slate-800/50">
      {/* Signal Parameters Grid */}
      <div className="p-4 grid grid-cols-3 gap-3">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <ArrowUpCircle className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-slate-400">Take Profit</span>
          </div>
          <div className="text-sm font-bold text-emerald-500">$98,000</div>
          <div className="text-xs text-emerald-400">+18.75%</div>
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <ArrowDownCircle className="w-4 h-4 text-rose-500" />
            <span className="text-xs text-slate-400">Stop Loss</span>
          </div>
          <div className="text-sm font-bold text-rose-500">$94,000</div>
          <div className="text-xs text-rose-400">-9.37%</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-slate-400">Entry Price</span>
          </div>
          <div className="text-sm font-bold text-blue-500">$96,500</div>
          <div className="text-xs text-blue-400">Current Price</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-slate-400">Risk/Reward</span>
          </div>
          <div className="text-sm font-bold text-purple-500">1:2.5</div>
          <div className="text-xs text-purple-400">Ratio</div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 col-span-2">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400">Created</span>
          </div>
          <div className="text-sm font-bold">2h ago</div>
          <div className="text-xs text-slate-400">Active Signal</div>
        </div>
      </div>

      {/* Signal Row */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between p-4 hover:bg-slate-700/30 transition-colors cursor-pointer border-t border-slate-700/50"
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
            <div className="text-base font-medium">{analyst.name}</div>
            <div className="text-xs text-pink-400">{analyst.type}</div>
            <div className="flex items-center gap-4 mt-1">
              <span className="text-sm text-slate-400">{analyst.stats.signals} signals</span>
              <span className="text-sm text-slate-400">{analyst.stats.followers} followers</span>
              <span className="text-sm text-emerald-400">{analyst.stats.success} success</span>
            </div>
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-slate-700/50">
          {/* Signal Description */}
          <div className="px-4 py-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
              <h3 className="text-sm font-medium mb-2">Signal Description</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Strong bullish momentum detected with multiple indicators confirming upward trend. 
                RSI showing oversold conditions with MACD crossover. 
                Key resistance levels have been broken with increased volume.
              </p>
            </div>
          </div>
          
          {/* Telegram Group Section */}
          <div className="p-4 border-t border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-400" />
                <span className="font-medium">Signal Group Chat</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleJoinGroup();
                }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                <Send className="w-4 h-4" />
                JOIN CHAT
              </button>
            </div>

            {/* Recent Messages */}
            <div className="space-y-3">
              {telegramMessages.map((message) => (
                <div 
                  key={message.id}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 border border-slate-700/50"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <img 
                      src={message.user.image}
                      alt={message.user.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm font-medium">{message.user.name}</span>
                    <span className="text-xs text-slate-400">{message.time}</span>
                  </div>
                  <p className="text-sm text-slate-300">
                    {message.text}
                  </p>
                </div>
              ))}
            </div>

            {/* View More Link */}
            <button 
              onClick={handleJoinGroup}
              className="w-full mt-3 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              View more messages in Telegram →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignalDetailsSection;