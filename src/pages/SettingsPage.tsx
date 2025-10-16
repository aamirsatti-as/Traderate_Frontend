import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  Wallet,
  Settings,
  Globe,
  Shield,
  Sliders,
  AlertCircle,
  ChevronRight,
  Power,
  Lock,
  User,
  AtSign,
  Image,
  Instagram,
  Facebook,
  Twitter,
  MessageCircle,
  Clock,
  TrendingUp,
  BarChart2,
  Scale,
  PieChart,
  Timer,
  DollarSign,
  Percent,
  Hash,
  ChevronDown
} from 'lucide-react';
import NavigationBar from '../components/NavigationBar';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [profileCompletion, setProfileCompletion] = useState(50);
  const [activeTab, setActiveTab] = useState('basic');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [profile, setProfile] = useState({
    photo: null,
    about: '',
    walletAddress: 'wallet_address',
    displayName: 'trading_hero_99',
    telegram: '@username'
  });

  const [tradingPreferences, setTradingPreferences] = useState({
    riskRewardRatio: 'medium',
    riskProfile: 'medium',
    swingDayScalp: 'swing',
    minimalConsensus: 'medium',
    minimalAnalystRating: 'medium',
    investmentSegment: 'medium',
    topic: 'medium',
    timeToCreation: 'medium',
    swingScalp: 'medium',
    spotFuturesOptions: 'spot',
    dexCexExchange: 'dex',
    shortLong: 'both'
  });

  const [communication, setCommunication] = useState({
    language: 'English',
    linkedAccounts: {
      instagram: '',
      facebook: '',
      telegram: '',
      twitter: ''
    }
  });

  return (
    <div className="bg-slate-900 min-h-screen text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="p-4 flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Settings</h1>
        </div>
      </div>

      {/* Profile Completion */}
      <div className="p-4">
        <div className="mb-2 flex justify-between items-center">
          <span className="text-sm text-slate-400">Profile completion: {profileCompletion}%</span>
        </div>
        <div className="w-full h-2 bg-slate-800 rounded-full">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full"
            style={{ width: `${profileCompletion}%` }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Photos Section */}
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <h2 className="font-semibold mb-2">Photos</h2>
          <p className="text-sm text-slate-400 mb-4">
            The main photo is how you appear to others on the signal view
          </p>
          <div className="flex gap-4 items-center">
            <div className="relative">
              <div className="w-20 h-20 rounded-xl bg-slate-700 flex items-center justify-center">
                {profile.photo ? (
                  <img src={profile.photo} alt="Profile" className="w-full h-full rounded-xl object-cover" />
                ) : (
                  <User className="w-8 h-8 text-slate-500" />
                )}
              </div>
            </div>
            <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm">
              Choose Image
            </button>
          </div>
        </div>

        {/* About Me */}
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <h2 className="font-semibold mb-2">About me</h2>
          <p className="text-sm text-slate-400 mb-4">
            Make it easy for others to get a sense of who you are
          </p>
          <textarea 
            className="w-full bg-slate-700/50 rounded-lg p-3 text-sm"
            placeholder="Share a few words about yourself..."
            rows={4}
            value={profile.about}
            onChange={(e) => setProfile(prev => ({...prev, about: e.target.value}))}
          />
        </div>

        {/* My Details */}
        <div className="space-y-4">
          <h2 className="font-semibold">My details</h2>
          <div className="space-y-2">
            {[
              { icon: <Wallet className="w-5 h-5" />, label: 'Wallet address', value: profile.walletAddress },
              { icon: <AtSign className="w-5 h-5" />, label: 'Display name', value: profile.displayName },
              { icon: <MessageCircle className="w-5 h-5" />, label: 'Telegram username', value: profile.telegram }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="text-slate-400">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">{item.label}</div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Trading Preferences */}
        <div className="space-y-4">
          <h2 className="font-semibold">Trading Preferences</h2>
          <div className="space-y-3">
            {/* Risk/Reward Ratio */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-pink-500" />
                  <span className="text-sm">Risk/Reward Ratio</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['Low', 'Medium', 'High'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setTradingPreferences(prev => ({...prev, riskRewardRatio: level.toLowerCase()}))}
                    className={`py-2 rounded-lg text-sm font-medium transition-all ${
                      tradingPreferences.riskRewardRatio === level.toLowerCase()
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600'
                        : 'bg-slate-700/50 hover:bg-slate-700'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Trading Style Preferences */}
            {[
              { icon: <TrendingUp />, label: 'Trading Style', options: ['Swing', 'Day', 'Scalp'], state: 'swingDayScalp' },
              { icon: <BarChart2 />, label: 'Asset Type', options: ['Spot', 'Futures', 'Options'], state: 'spotFuturesOptions' },
              { icon: <PieChart />, label: 'Exchange Type', options: ['DEX', 'CEX'], state: 'dexCexExchange' },
              { icon: <Scale />, label: 'Position Type', options: ['Short', 'Long', 'Both'], state: 'shortLong' }
            ].map((item, index) => (
              <div key={index} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-pink-500 w-4 h-4">
                    {item.icon}
                  </div>
                  <span className="text-sm">{item.label}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {item.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setTradingPreferences(prev => ({...prev, [item.state]: option.toLowerCase()}))}
                      className={`py-2 rounded-lg text-sm font-medium transition-all ${
                        tradingPreferences[item.state] === option.toLowerCase()
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600'
                          : 'bg-slate-700/50 hover:bg-slate-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Communication */}
        <div className="space-y-4">
          <h2 className="font-semibold">Communication</h2>
          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" />
                <span>Language</span>
              </div>
              <select 
                value={communication.language}
                onChange={(e) => setCommunication(prev => ({...prev, language: e.target.value}))}
                className="bg-transparent text-right"
              >
                <option value="English">English</option>
                <option value="Hebrew">Hebrew</option>
              </select>
            </div>
          </div>
        </div>

        {/* Linked Accounts */}
        <div className="space-y-4">
          <h2 className="font-semibold">Linked Accounts</h2>
          <div className="space-y-2">
            {[
              { icon: <Instagram />, name: 'Instagram' },
              { icon: <Facebook />, name: 'Facebook' },
              { icon: <MessageCircle />, name: 'Telegram' },
              { icon: <Twitter />, name: 'Twitter' }
            ].map((platform, index) => (
              <div key={index} className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className="text-slate-400">
                    {platform.icon}
                  </div>
                  <span>{platform.name}</span>
                </div>
                <button className="text-pink-500 text-sm font-medium">
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <NavigationBar onQuickAction={() => navigate('/create-signal')} />
    </div>
  );
};

export default SettingsPage;