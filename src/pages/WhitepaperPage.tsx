import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, Users, BarChart2, Shield, ArrowLeft, Menu, ChevronRight, Search, Star } from 'lucide-react';
import NavigationBar from '../components/NavigationBar';

const WhitepaperPage = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('executive');
  
  const sections = [
    {
      id: 'executive',
      title: 'Executive Summary',
      icon: Star,
      content: `Traderate is a decentralized, community-driven trading platform offering high-quality,
      blockchain-verified trading signals that can be voted on and executed automatically. With a
      gamified experience, users benefit from collective intelligence, transparent rewards, and
      automated trading.`
    },
    {
      id: 'market',
      title: 'Market Size',
      icon: BarChart2,
      content: `The cryptocurrency trading and social engagement markets have witnessed significant
      growth, particularly within Telegram-based communities. Platforms like eToro have recorded 
      annual trading volumes exceeding $1 trillion, highlighting the immense potential for social trading.`
    },
    {
      id: 'governance',
      title: 'Governance',
      icon: Users,
      content: `Traderate operates with a hybrid governance model, combining DAO-driven decision-making 
      with oversight from the Traderate Foundation. The community actively participates in platform 
      development through token-based voting.`
    },
    {
      id: 'security',
      title: 'Security',
      icon: Shield,
      content: `Security is paramount at Traderate. We implement advanced protocols including smart
      contract audits, secure API integrations, and maintain an insurance fund allocating 1% of 
      revenue to protect users against unforeseen events.`
    }
  ];

  const features = [
    {
      title: "Blockchain Verification",
      description: "All trading signals are verified on-chain for complete transparency"
    },
    {
      title: "Community Governance",
      description: "Token holders participate in platform decisions through DAO"
    },
    {
      title: "Automated Trading",
      description: "Execute trades automatically based on verified signals"
    },
    {
      title: "Reward System",
      description: "Earn rewards for accurate signal prediction and platform engagement"
    }
  ];

  return (
    <div className="bg-slate-900 min-h-screen text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold">Whitepaper</h1>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/20 to-purple-500/20 opacity-50" />
        <div className="relative p-6 pt-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600">
              <Book className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Traderate</h2>
              <p className="text-slate-400">Technical Whitepaper v1.0</p>
            </div>
          </div>
          <p className="text-slate-300 leading-relaxed">
            A comprehensive guide to our decentralized trading platform, combining blockchain verification,
            community governance, and automated execution.
          </p>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-2 gap-3">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`p-4 rounded-xl border transition-all ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-500/50'
                  : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'
              }`}
            >
              <section.icon className={`w-5 h-5 mb-2 ${
                activeSection === section.id ? 'text-pink-500' : 'text-slate-400'
              }`} />
              <div className="text-sm font-medium">{section.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Section Content */}
      <div className="p-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-bold mb-4">
            {sections.find(s => s.id === activeSection)?.title}
          </h3>
          <p className="text-slate-300 leading-relaxed">
            {sections.find(s => s.id === activeSection)?.content}
          </p>
        </div>
      </div>

      {/* Key Features */}
      <div className="p-4 mt-4">
        <h3 className="text-lg font-bold mb-4">Key Features</h3>
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-medium mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-24 left-4 right-4">
        <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-medium hover:opacity-90 transition-opacity">
          Download Full Whitepaper
        </button>
      </div>

      {/* Navigation Bar */}
      <NavigationBar onQuickAction={() => navigate('/create-signal')} />
    </div>
  );
};

export default WhitepaperPage;