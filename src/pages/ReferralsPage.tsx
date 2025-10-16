import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Copy, Share2, Users, Wallet, Award, Gift } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';

const ReferralsPage = () => {
  const navigate = useNavigate();
  const [showCopiedAlert, setShowCopiedAlert] = useState(false);

  const referralData = {
    totalReferrals: 124,
    activeReferrals: 89,
    totalEarnings: "1,234.56",
    referralCode: "SARAH7J9K2",
    recentReferrals: [
      {
        id: 1,
        username: "Alex Thompson",
        date: "2 hours ago",
        status: "Active",
        earnings: "+12.5 TRADE"
      },
      {
        id: 2,
        username: "Maria Garcia",
        date: "1 day ago",
        status: "Active",
        earnings: "+8.3 TRADE"
      },
      {
        id: 3,
        username: "John Smith",
        date: "2 days ago",
        status: "Pending",
        earnings: "Waiting"
      }
    ],
    rewardTiers: [
      {
        level: "Bronze",
        referrals: "0-10",
        reward: "5% commission",
        current: true
      },
      {
        level: "Silver",
        referrals: "11-50",
        reward: "7.5% commission",
        current: false
      },
      {
        level: "Gold",
        referrals: "51+",
        reward: "10% commission",
        current: false
      }
    ]
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralData.referralCode);
    setShowCopiedAlert(true);
    setTimeout(() => setShowCopiedAlert(false), 2000);
  };

  return (
    <PageTransition>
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
            <h1 className="text-lg font-bold">Referrals</h1>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="p-4 grid grid-cols-2 gap-3">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-blue-500" />
              <span className="text-xs text-slate-400">Total Referrals</span>
            </div>
            <div className="text-xl font-bold text-blue-500">{referralData.totalReferrals}</div>
            <div className="text-xs text-slate-400 mt-1">{referralData.activeReferrals} active users</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <Wallet className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-slate-400">Total Earnings</span>
            </div>
            <div className="text-xl font-bold text-emerald-500">{referralData.totalEarnings} TRADE</div>
            <div className="text-xs text-slate-400 mt-1">Lifetime earnings</div>
          </div>
        </div>

        {/* Referral Code Section */}
        <div className="p-4">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-500" />
                <span className="font-medium">Your Referral Code</span>
              </div>
              <button
                onClick={copyReferralCode}
                className="px-3 py-1 text-sm rounded-full bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 transition-colors flex items-center gap-1"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-lg font-mono text-lg text-center border border-pink-500/20">
              {referralData.referralCode}
            </div>
            
            <div className="flex justify-center mt-4">
              <button className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-sm font-bold flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share Referral Link
              </button>
            </div>
          </div>
        </div>

        {/* Reward Tiers */}
        <div className="p-4">
          <h2 className="text-lg font-bold mb-3">Reward Tiers</h2>
          <div className="space-y-2">
            {referralData.rewardTiers.map((tier) => (
              <div 
                key={tier.level}
                className={`p-4 rounded-xl border ${
                  tier.current 
                    ? 'bg-gradient-to-r from-pink-500/20 to-purple-600/20 border-pink-500/30' 
                    : 'bg-slate-800/50 border-slate-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Award className={`w-5 h-5 ${tier.current ? 'text-pink-500' : 'text-slate-400'}`} />
                    <div>
                      <div className="font-medium">{tier.level}</div>
                      <div className="text-sm text-slate-400">{tier.referrals} referrals</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-emerald-400">{tier.reward}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Referrals */}
        <div className="p-4">
          <h2 className="text-lg font-bold mb-3">Recent Referrals</h2>
          <div className="space-y-2">
            {referralData.recentReferrals.map((referral) => (
              <div key={referral.id} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{referral.username}</div>
                    <div className="text-sm text-slate-400">{referral.date}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm ${
                      referral.status === 'Active' ? 'text-emerald-500' : 'text-amber-500'
                    }`}>
                      {referral.earnings}
                    </div>
                    <div className="text-xs text-slate-400">{referral.status}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Copied Alert */}
        {showCopiedAlert && (
          <div className="fixed bottom-20 left-4 right-4 animate-in fade-in slide-in-from-bottom duration-300">
            <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg">
              <div className="font-medium">Success</div>
              <div className="text-sm">Referral code copied to clipboard!</div>
            </div>
          </div>
        )}

        {/* Navigation Bar */}
        <NavigationBar onQuickAction={() => navigate('/create-signal')} />
      </div>
    </PageTransition>
  );
};

export default ReferralsPage;