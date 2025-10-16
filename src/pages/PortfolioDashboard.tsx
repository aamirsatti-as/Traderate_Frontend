import React from 'react';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PieChart,
  ArrowRight,
  Bell,
  BarChart2,
  RefreshCw,
  Clock,
  DollarSign,
  Percent,
  Award,
  Shield
} from 'lucide-react';
import {
  AreaChart,
  Area,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';
import ReputationPointsInfo from '../components/profile/ReputationPointsInfo';
import { getUserAchievements } from '../lib/reputationSystem';

const PortfolioDashboard = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = React.useState('1W');
  
  // Get recent achievements
  const achievements = getUserAchievements().filter(a => a.completed).slice(0, 3);

  const portfolioStats = {
    totalValue: 45678.90,
    todayChange: 1234.56,
    todayChangePercent: 2.78,
    totalProfit: 12345.67,
    totalProfitPercent: 37.2
  };

  const performanceData = [
    { date: 'Mon', value: 41000 },
    { date: 'Tue', value: 42400 },
    { date: 'Wed', value: 42800 },
    { date: 'Thu', value: 43900 },
    { date: 'Fri', value: 44200 },
    { date: 'Sat', value: 45100 },
    { date: 'Sun', value: 45678.90 }
  ];

  const portfolioDistribution = [
    { name: 'BTC', value: 45, color: '#F7931A' },
    { name: 'ETH', value: 30, color: '#627EEA' },
    { name: 'TON', value: 15, color: '#0088CC' },
    { name: 'Other', value: 10, color: '#E91E63' }
  ];

  const recentTransactions = [
    {
      id: 1,
      type: 'Buy',
      asset: 'Bitcoin',
      amount: '0.056 BTC',
      value: '$2,345.67',
      time: '2h ago'
    },
    {
      id: 2,
      type: 'Sell',
      asset: 'Ethereum',
      amount: '1.5 ETH',
      value: '$3,456.78',
      time: '5h ago'
    }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-pink-500/20">
          <p className="text-slate-400 text-xs">Portfolio Value</p>
          <p className="text-white font-bold text-base">${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <PageTransition>
      <div className="bg-slate-900 min-h-screen text-white pb-20">
        {/* Header */}
        <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50 p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-bold">Portfolio</h1>
              <p className="text-slate-400 text-sm">Welcome back, Trader</p>
            </div>
            <button className="p-2 rounded-full bg-slate-700/50">
              <Bell className="w-6 h-6 text-slate-400" />
            </button>
          </div>
          
          {/* Portfolio Value */}
          <div className="mt-4">
            <div className="text-sm text-slate-400">Total Portfolio Value</div>
            <div className="flex items-baseline gap-3 mt-1">
              <div className="text-3xl font-bold">${portfolioStats.totalValue.toLocaleString()}</div>
              <div className={`flex items-center ${portfolioStats.todayChange >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {portfolioStats.todayChange >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                <span className="text-sm font-medium">
                  {portfolioStats.todayChangePercent}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reputation Points */}
        <div className="p-4">
          <ReputationPointsInfo />
        </div>

        {/* Recent Achievements */}
        {achievements.length > 0 && (
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold flex items-center gap-2">
                <Award className="w-5 h-5 text-pink-500" />
                Recent Achievements
              </h2>
              <button 
                onClick={() => navigate('/achievements')}
                className="text-sm text-slate-400 flex items-center gap-1"
              >
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div 
                  key={achievement.id}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/30 bg-emerald-500/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-emerald-500/10">
                        <Award className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <div className="font-medium">{achievement.name}</div>
                        <div className="text-sm text-slate-400">{achievement.description}</div>
                      </div>
                    </div>
                    <div className="text-emerald-500 font-medium">
                      +{achievement.reward.toLocaleString()} TRT
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button
              onClick={() => navigate('/achievements')}
              className="w-full mt-3 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors text-sm"
            >
              View All Achievements
            </button>
          </div>
        )}

        {/* Active Trades */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold">Active Trades</h2>
            <button 
              onClick={() => navigate('/portfolio/trades')}
              className="text-sm text-slate-400 flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-slate-700/50 flex items-center justify-center mx-auto mb-4">
                  <BarChart2 className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-lg font-medium mb-2">No active trades</h3>
                <p className="text-sm text-slate-400 max-w-xs mx-auto">
                  You don't have any active trades. Execute a signal to start trading.
                </p>
                <button
                  onClick={() => navigate('/signals')}
                  className="mt-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-sm font-medium"
                >
                  Find Signals
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold">Performance</h2>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y', 'All'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 rounded-full text-xs transition-all ${
                    timeRange === range
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600'
                      : 'bg-slate-800/50 text-slate-400'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                  <XAxis dataKey="date" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#ec4899"
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Portfolio Distribution */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold">Distribution</h2>
            <button className="text-sm text-slate-400 flex items-center gap-1">
              Details <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex">
              <div className="w-1/2">
                <RechartsPieChart width={150} height={150}>
                  <Pie
                    data={portfolioDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={60}
                    dataKey="value"
                  >
                    {portfolioDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </RechartsPieChart>
              </div>
              <div className="w-1/2">
                {portfolioDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-400">{item.name}</span>
                    <span className="text-sm font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold">Recent Transactions</h2>
            <button className="text-sm text-slate-400 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {recentTransactions.map(transaction => (
              <div key={transaction.id} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'Buy' ? 'bg-emerald-500/10' : 'bg-rose-500/10'
                    }`}>
                      {transaction.type === 'Buy' ? (
                        <TrendingUp className={`w-5 h-5 text-emerald-500`} />
                      ) : (
                        <TrendingDown className={`w-5 h-5 text-rose-500`} />
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{transaction.asset}</div>
                      <div className="text-sm text-slate-400">{transaction.amount}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{transaction.value}</div>
                    <div className="text-sm text-slate-400">{transaction.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Bar */}
        <NavigationBar onQuickAction={() => navigate('/create-signal')} />
      </div>
    </PageTransition>
  );
};

export default PortfolioDashboard;