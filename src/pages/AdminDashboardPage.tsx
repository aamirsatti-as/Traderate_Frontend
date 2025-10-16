import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Settings, 
  Users, 
  BarChart2, 
  Sliders, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  XCircle,
  Clock,
  Percent,
  PieChart,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';
import PageTransition from '../components/PageTransition';
import NavigationBar from '../components/NavigationBar';
import AdminConfigPanel from '../components/dashboard/AdminConfigPanel';
import { useVotingSystem, initializeValidators, initializeVotingSystem } from '../lib/votingSystem';

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');
  
  const { config, signals } = useVotingSystem();
  
  // Initialize voting system if needed
  React.useEffect(() => {
    initializeVotingSystem();
  }, []);
  
  // Generate analytics data
  const generateAnalytics = () => {
    // Count signals by stage
    const signalsByStage = {
      validator: 0,
      community: 0,
      executable: 0,
      rejected: 0
    };
    
    signals.forEach(signal => {
      signalsByStage[signal.stage]++;
    });
    
    // Generate vote data over time
    const voteData = [
      { date: 'Mon', validatorVotes: 12, communityVotes: 45 },
      { date: 'Tue', validatorVotes: 19, communityVotes: 63 },
      { date: 'Wed', validatorVotes: 15, communityVotes: 58 },
      { date: 'Thu', validatorVotes: 22, communityVotes: 75 },
      { date: 'Fri', validatorVotes: 28, communityVotes: 92 },
      { date: 'Sat', validatorVotes: 26, communityVotes: 84 },
      { date: 'Sun', validatorVotes: 30, communityVotes: 105 }
    ];
    
    // Generate success rate data
    const successRateData = [
      { name: 'Successful', value: 78, color: '#10b981' },
      { name: 'Failed', value: 22, color: '#ef4444' }
    ];
    
    return {
      signalsByStage,
      voteData,
      successRateData,
      totalUsers: 1250,
      activeUsers: 845,
      totalSignals: signals.size,
      validatorCount: 125
    };
  };
  
  const analytics = generateAnalytics();
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg p-3 border border-slate-700/50">
          <p className="text-slate-300 font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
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
              <h1 className="text-lg font-bold">Admin Dashboard</h1>
            </div>
            <button 
              onClick={() => setShowConfigPanel(true)}
              className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
          
          {/* Tabs */}
          <div className="px-4 pb-4">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  activeTab === 'overview'
                    ? 'bg-pink-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <BarChart2 className="w-4 h-4" />
                Overview
              </button>
              
              <button
                onClick={() => setActiveTab('users')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  activeTab === 'users'
                    ? 'bg-pink-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <Users className="w-4 h-4" />
                Users
              </button>
              
              <button
                onClick={() => setActiveTab('signals')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  activeTab === 'signals'
                    ? 'bg-pink-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                Signals
              </button>
              
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                  activeTab === 'settings'
                    ? 'bg-pink-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <Sliders className="w-4 h-4" />
                Settings
              </button>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="p-4">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-slate-400">Total Users</span>
                  </div>
                  <div className="text-xl font-bold">{analytics.totalUsers}</div>
                  <div className="text-xs text-slate-400 mt-1">{analytics.activeUsers} active</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-slate-400">Total Signals</span>
                  </div>
                  <div className="text-xl font-bold">{analytics.totalSignals}</div>
                  <div className="text-xs text-emerald-400 mt-1">
                    {analytics.signalsByStage.executable} executable
                  </div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-purple-500" />
                    <span className="text-xs text-slate-400">Success Rate</span>
                  </div>
                  <div className="text-xl font-bold text-purple-500">78%</div>
                  <div className="text-xs text-purple-400 mt-1">Last 30 days</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Percent className="w-4 h-4 text-pink-500" />
                    <span className="text-xs text-slate-400">Validators</span>
                  </div>
                  <div className="text-xl font-bold text-pink-500">{analytics.validatorCount}</div>
                  <div className="text-xs text-pink-400 mt-1">Top {config.validatorPercentage}%</div>
                </div>
              </div>
              
              {/* Signals by Stage */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">Signals by Stage</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-xs text-slate-400">Validator Stage</span>
                    </div>
                    <div className="text-lg font-bold text-blue-500">
                      {analytics.signalsByStage.validator}
                    </div>
                  </div>
                  
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-purple-500" />
                      <span className="text-xs text-slate-400">Community Stage</span>
                    </div>
                    <div className="text-lg font-bold text-purple-500">
                      {analytics.signalsByStage.community}
                    </div>
                  </div>
                  
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs text-slate-400">Executable</span>
                    </div>
                    <div className="text-lg font-bold text-emerald-500">
                      {analytics.signalsByStage.executable}
                    </div>
                  </div>
                  
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <XCircle className="w-4 h-4 text-rose-500" />
                      <span className="text-xs text-slate-400">Rejected</span>
                    </div>
                    <div className="text-lg font-bold text-rose-500">
                      {analytics.signalsByStage.rejected}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Vote Activity Chart */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Vote Activity</h3>
                  <div className="flex gap-2">
                    {['24h', '7d', '30d', 'All'].map((range) => (
                      <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-3 py-1 rounded-full text-xs transition-all ${
                          timeRange === range
                            ? 'bg-pink-500 text-white'
                            : 'bg-slate-700 text-slate-400'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={analytics.voteData}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" />
                      <XAxis dataKey="date" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip content={<CustomTooltip />} />
                      <Area 
                        type="monotone" 
                        dataKey="validatorVotes" 
                        stackId="1"
                        stroke="#3b82f6" 
                        fill="#3b82f6" 
                        fillOpacity={0.3}
                        name="Validator Votes"
                        color="#3b82f6"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="communityVotes" 
                        stackId="1"
                        stroke="#a855f7" 
                        fill="#a855f7" 
                        fillOpacity={0.3}
                        name="Community Votes"
                        color="#a855f7"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              {/* Success Rate Chart */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">Signal Success Rate</h3>
                <div className="flex">
                  <div className="w-1/2">
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <RechartsPieChart>
                          <Pie
                            data={analytics.successRateData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {analytics.successRateData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip content={<CustomTooltip />} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="w-1/2 flex flex-col justify-center">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                        <span className="text-sm">Successful: 78%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-rose-500" />
                        <span className="text-sm">Failed: 22%</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">
                        Based on signals that reached executable stage
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* Search & Filter */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search users..."
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                </div>
                <button className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Filter className="w-5 h-5 text-slate-400" />
                </button>
                <button className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Download className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              
              {/* User Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-slate-400">Total Users</span>
                  </div>
                  <div className="text-xl font-bold">{analytics.totalUsers}</div>
                  <div className="text-xs text-blue-400 mt-1">+125 this week</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-slate-400">Active Users</span>
                  </div>
                  <div className="text-xl font-bold text-emerald-500">{analytics.activeUsers}</div>
                  <div className="text-xs text-emerald-400 mt-1">67.6% of total</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="w-4 h-4 text-rose-500" />
                    <span className="text-xs text-slate-400">Inactive Users</span>
                  </div>
                  <div className="text-xl font-bold text-rose-500">
                    {analytics.totalUsers - analytics.activeUsers}
                  </div>
                  <div className="text-xs text-rose-400 mt-1">32.4% of total</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Percent className="w-4 h-4 text-pink-500" />
                    <span className="text-xs text-slate-400">Validators</span>
                  </div>
                  <div className="text-xl font-bold text-pink-500">{analytics.validatorCount}</div>
                  <div className="text-xs text-pink-400 mt-1">Top {config.validatorPercentage}%</div>
                </div>
              </div>
              
              {/* User table placeholder */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">User List</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700/50">
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">User</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Role</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Reputation</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Success Rate</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...Array(5)].map((_, i) => (
                        <tr key={i} className="border-b border-slate-700/30">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-700"></div>
                              <div>
                                <div className="font-medium">User {i + 1}</div>
                                <div className="text-xs text-slate-400">user{i + 1}@example.com</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {i < 2 ? (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400">
                                Validator
                              </span>
                            ) : (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-400">
                                Regular
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium">{85 + i * 3}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-emerald-500">{92 - i * 2}%</div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'signals' && (
            <div className="space-y-6">
              {/* Search & Filter */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search signals..."
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                </div>
                <button className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Filter className="w-5 h-5 text-slate-400" />
                </button>
                <button className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                  <Download className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              
              {/* Signal Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-slate-400">Validator Stage</span>
                  </div>
                  <div className="text-xl font-bold text-blue-500">
                    {analytics.signalsByStage.validator}
                  </div>
                  <div className="text-xs text-blue-400 mt-1">Awaiting validation</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span className="text-xs text-slate-400">Community Stage</span>
                  </div>
                  <div className="text-xl font-bold text-purple-500">
                    {analytics.signalsByStage.community}
                  </div>
                  <div className="text-xs text-purple-400 mt-1">Public voting</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-slate-400">Executable</span>
                  </div>
                  <div className="text-xl font-bold text-emerald-500">
                    {analytics.signalsByStage.executable}
                  </div>
                  <div className="text-xs text-emerald-400 mt-1">Ready for trading</div>
                </div>
                
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                  <div className="flex items-center gap-2 mb-1">
                    <XCircle className="w-4 h-4 text-rose-500" />
                    <span className="text-xs text-slate-400">Rejected</span>
                  </div>
                  <div className="text-xl font-bold text-rose-500">
                    {analytics.signalsByStage.rejected}
                  </div>
                  <div className="text-xs text-rose-400 mt-1">Failed validation</div>
                </div>
              </div>
              
              {/* Signal table placeholder */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">Recent Signals</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700/50">
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Signal</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Creator</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Stage</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Votes</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Consensus</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-slate-400">Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...Array(5)].map((_, i) => (
                        <tr key={i} className="border-b border-slate-700/30">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${
                                i % 4 === 0 ? 'bg-blue-500' :
                                i % 4 === 1 ? 'bg-purple-500' :
                                i % 4 === 2 ? 'bg-emerald-500' :
                                'bg-rose-500'
                              }`}></div>
                              <div className="font-medium">BTC/USDT</div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                i % 2 === 0 
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-rose-500/20 text-rose-400'
                              }`}>
                                {i % 2 === 0 ? 'LONG' : 'SHORT'}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-slate-700"></div>
                              <span>User {i + 1}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              i % 4 === 0 ? 'bg-blue-500/10 text-blue-400' :
                              i % 4 === 1 ? 'bg-purple-500/10 text-purple-400' :
                              i % 4 === 2 ? 'bg-emerald-500/10 text-emerald-400' :
                              'bg-rose-500/10 text-rose-400'
                            }`}>
                              {i % 4 === 0 ? 'Validator' :
                               i % 4 === 1 ? 'Community' :
                               i % 4 === 2 ? 'Executable' :
                               'Rejected'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium">{(i + 1) * 15}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className={`${
                              (i + 1) * 15 > 70 ? 'text-emerald-500' : 'text-slate-400'
                            }`}>
                              {65 + (i * 5)}%
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-slate-400">{i + 1}h ago</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="space-y-6">
              {/* Current Configuration */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">Current Configuration</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Validator Threshold</div>
                      <div className="text-sm text-slate-400">
                        % of validators needed to vote
                      </div>
                    </div>
                    <div className="text-lg font-bold text-pink-500">{config.validatorThreshold}%</div>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Validator Consensus</div>
                      <div className="text-sm text-slate-400">
                        % of positive votes needed in validator stage
                      </div>
                    </div>
                    <div className="text-lg font-bold text-pink-500">{config.validatorConsensusThreshold}%</div>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Community Threshold</div>
                      <div className="text-sm text-slate-400">
                        % of users needed to vote
                      </div>
                    </div>
                    <div className="text-lg font-bold text-pink-500">{config.communityThreshold}%</div>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Community Consensus</div>
                      <div className="text-sm text-slate-400">
                        % of positive votes needed in community stage
                      </div>
                    </div>
                    <div className="text-lg font-bold text-pink-500">{config.communityConsensusThreshold}%</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Validator Selection</div>
                      <div className="text-sm text-slate-400">
                        Top % of users considered validators
                      </div>
                    </div>
                    <div className="text-lg font-bold text-pink-500">{config.validatorPercentage}%</div>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowConfigPanel(true)}
                  className="w-full mt-6 bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Settings className="w-5 h-5" />
                  Update Configuration
                </button>
              </div>
              
              {/* Other Settings */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <h3 className="text-lg font-bold mb-4">System Settings</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Default Balance</div>
                      <div className="text-sm text-slate-400">
                        For new users
                      </div>
                    </div>
                    <div className="text-lg font-bold">1,000 TRT</div>
                  </div>
                  
                  <div className="flex justify-between items-center pb-3 border-b border-slate-700/30">
                    <div>
                      <div className="font-medium">Referral Reward</div>
                      <div className="text-sm text-slate-400">
                        Per invitation
                      </div>
                    </div>
                    <div className="text-lg font-bold">50 TRT</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Airdrop End Time</div>
                      <div className="text-sm text-slate-400">
                        Countdown to end
                      </div>
                    </div>
                    <div className="text-lg font-bold">14d 6h 23m</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Admin Config Panel */}
        <AdminConfigPanel 
          isOpen={showConfigPanel}
          onClose={() => setShowConfigPanel(false)}
        />
        
        <NavigationBar onQuickAction={() => navigate('/create-signal')} />
      </div>
    </PageTransition>
  );
};

export default AdminDashboardPage;