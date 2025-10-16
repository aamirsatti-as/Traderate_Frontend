import React, { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  X, 
  User,
  Signal,
  Award,
  Wallet,
  Bell,
  Users,
  Gift,
  Trophy,
  FileText,
  HelpCircle,
  Settings,
  LogOut,
  BarChart2
} from 'lucide-react';
import { useMenuStore, useAuthStore } from '../lib/store';

const MainMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, actions } = useMenuStore();
  const { logout } = useAuthStore(); // Fixed: Directly destructure logout from useAuthStore
  const menuRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { icon: User, label: 'Personal Area', path: '/personal' },
    { icon: Wallet, label: 'Portfolio', path: '/portfolio' },
    { icon: Signal, label: 'Signals', path: '/signals' },
    { icon: Award, label: 'Staking', path: '/staking' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Users, label: 'Community', path: '/community' },
    { icon: Gift, label: 'Referrals', path: '/referrals' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: FileText, label: 'Whitepaper', path: '/whitepaper' },
    { icon: HelpCircle, label: 'Support', path: '/support' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: BarChart2, label: 'Admin Dashboard', path: '/admin' }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    actions.close();
  };

  const handleLogout = () => {
    logout(); // Fixed: Call logout directly
    actions.close();
    navigate('/login');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        actions.close();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, actions]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm">
      <div ref={menuRef} className="absolute right-0 top-0 bottom-0 w-80 bg-[#0f172a]/80 backdrop-blur-md border-l border-slate-800/50 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 flex justify-between items-center border-b border-slate-800/50">
          <h2 className="text-xl font-bold text-pink-500">Menu</h2>
          <button
            onClick={actions.close}
            className="p-2 rounded-full hover:bg-slate-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="py-4">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className="w-full px-6 py-3 flex items-center gap-3 hover:bg-slate-800/50 transition-colors text-slate-300 hover:text-white"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800/50">
          <button
            onClick={handleLogout}
            className="w-full px-6 py-3 flex items-center gap-3 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;