import React, { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Wallet, CheckCircle, XCircle } from 'lucide-react';
import ChartSection from '../components/dashboard/ChartSection';
import SignalDetailsSection from '../components/dashboard/SignalDetailsSection';
import SignalParameters from '../components/dashboard/SignalParameters';
import ShareModal from '../components/ShareModal';
import PageTransition from '../components/PageTransition';
import SignalVotingControls from '../components/signals/SignalVotingControls';
import VotingStageIndicator from '../components/signals/VotingStageIndicator';
import { getSignalVotingStatus } from '../lib/votingSystem';
import ExecuteSignalModal from '../components/ExecuteSignalModal';

const SignalDetailsPage = () => {
  const { signalId } = useParams();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = React.useState(false);
  const [showExecuteModal, setShowExecuteModal] = React.useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Get voting status for this signal
  const voteData = getSignalVotingStatus(signalId || '');

  const signalData = {
    id: signalId,
    pair: "BTC/USDT",
    type: "LONG",
    entry: "96,500",
    takeProfit: "98,000",
    stopLoss: "94,000",
    consensus: "89%",
    votes: 1250,
    time: "2h ago",
    riskReward: "1:2.5",
    status: "Active Signal",
    analyst: {
      name: "Sarah Johnson",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
      type: "Top Analyst",
      stats: {
        signals: 1234,
        followers: "23.5K",
        success: "95%"
      }
    }
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleExecute = () => {
    setShowExecuteModal(true);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-900 text-white pb-20">
        {/* Balance Bar */}
        <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
          <div className="p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-300">
                <Wallet className="w-4 h-4 text-pink-500" />
                <span className="text-sm">Balance:</span>
                <span className="text-sm font-bold">1,234.56 TRT</span>
              </div>
              <button className="px-4 py-1.5 bg-pink-500 rounded-full text-sm font-medium text-white hover:bg-pink-600 transition-colors">
                Connect Wallet
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Header */}
        <div className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold">Signal Details</h1>
            </div>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Analyst Profile */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 p-0.5">
              <img 
                src={signalData.analyst.image}
                alt={signalData.analyst.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div>
              <div className="font-medium">{signalData.analyst.name}</div>
              <div className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-block mt-1">
                {signalData.analyst.type}
              </div>
              <div className="flex items-center gap-4 mt-1">
                <span className="text-sm text-slate-400">{signalData.analyst.stats.signals} signals</span>
                <span className="text-sm text-slate-400">{signalData.analyst.stats.followers} followers</span>
                <span className="text-sm text-emerald-400">{signalData.analyst.stats.success} success</span>
              </div>
            </div>
          </div>
        </div>

        {/* Signal Parameters */}
        <SignalParameters
          takeProfit={signalData.takeProfit}
          stopLoss={signalData.stopLoss}
          entry={signalData.entry}
          riskReward={signalData.riskReward}
          time={signalData.time}
          status={signalData.status}
        />

        {/* Voting Stage Indicator */}
        <div className="p-4">
          <VotingStageIndicator voteData={voteData} />
        </div>

        {/* Chart Section */}
        <div ref={chartRef}>
          <ChartSection 
            signalId={signalId}
            priceLines={{
              takeProfit: 98000,
              stopLoss: 94000,
              currentPrice: 96500
            }}
          />
        </div>

        {/* Voting Controls */}
        <SignalVotingControls signalId={signalId || ''} />

        {/* Execute Button - Only show for executable signals */}
        {voteData?.stage === 'executable' && (
          <div className="p-4">
            <button
              onClick={handleExecute}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <CheckCircle className="w-5 h-5" />
              Execute Signal
            </button>
          </div>
        )}

        {/* Additional Details */}
        <SignalDetailsSection 
          analyst={signalData.analyst}
          onSignalClick={() => {}}
        />

        {/* Share Modal */}
        <ShareModal 
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          chartRef={chartRef}
          signalDetails={{
            pair: signalData.pair,
            type: signalData.type,
            entry: signalData.entry,
            takeProfit: signalData.takeProfit,
            stopLoss: signalData.stopLoss,
            consensus: signalData.consensus
          }}
        />

        {/* Execute Signal Modal */}
        {showExecuteModal && (
          <ExecuteSignalModal 
            onClose={() => setShowExecuteModal(false)}
            signalData={{
              id: signalId || '',
              pair: signalData.pair,
              type: signalData.type,
              entry: signalData.entry,
              takeProfit: signalData.takeProfit,
              stopLoss: signalData.stopLoss,
              analyst: signalData.analyst
            }}
          />
        )}
      </div>
    </PageTransition>
  );
};

export default SignalDetailsPage;