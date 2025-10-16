import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Signal, Users, Wallet, Star, ChevronRight, Settings } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';

const NotificationsPage = () => {
  const navigate = useNavigate();
  const [notifications] = useState([
    {
      id: 1,
      type: 'signal',
      title: 'New Signal Alert',
      message: 'BTC/USDT long position signal with 89% consensus',
      time: '2m ago',
      icon: Signal,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      link: '/signals/btc-long'
    },
    {
      id: 2,
      type: 'follower',
      title: 'New Follower',
      message: 'Sarah Johnson started following your signals',
      time: '15m ago',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      link: '/profile/sarah'
    },
    {
      id: 3,
      type: 'reward',
      title: 'Reward Earned',
      message: 'You earned 50 TRT from your successful signal',
      time: '1h ago',
      icon: Wallet,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      link: '/rewards'
    },
    {
      id: 4,
      type: 'achievement',
      title: 'New Achievement',
      message: 'Reached 100 successful signals! Keep it up!',
      time: '2h ago',
      icon: Star,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      link: '/achievements'
    }
  ]);

  const handleNotificationClick = (link: string) => {
    navigate(link);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white">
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
              <h1 className="text-lg font-bold">Notifications</h1>
            </div>
            <button 
              onClick={() => navigate('/settings')}
              className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="p-4 space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification.link)}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 cursor-pointer hover:bg-slate-800/70 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full ${notification.bgColor} flex items-center justify-center`}>
                  <notification.icon className={`w-5 h-5 ${notification.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{notification.title}</h3>
                    <span className="text-xs text-slate-400">{notification.time}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{notification.message}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8">
            <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium mb-2">No Notifications</h3>
            <p className="text-slate-400 text-center">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        )}

        <NavigationBar onQuickAction={() => navigate('/create-signal')} />
      </div>
    </PageTransition>
  );
};

export default NotificationsPage;