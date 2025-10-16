import React from 'react';
import { Users, CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';
import { VoteData } from '../../lib/votingSystem';

interface VotingStageIndicatorProps {
  voteData?: VoteData;
  compact?: boolean;
}

const VotingStageIndicator: React.FC<VotingStageIndicatorProps> = ({ 
  voteData,
  compact = false
}) => {
  if (!voteData) {
    return (
      <div className={`flex items-center gap-2 ${compact ? 'text-xs' : 'text-sm'}`}>
        <Clock className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-slate-400`} />
        <span className="text-slate-400">Awaiting votes</span>
      </div>
    );
  }

  const { stage, validatorVotes, communityVotes } = voteData;
  
  // Determine stage display information
  const getStageInfo = () => {
    switch (stage) {
      case 'validator':
        return {
          icon: <Users className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-blue-500`} />,
          label: 'Validator Stage',
          description: `${validatorVotes.total} validators voted (${validatorVotes.consensus.toFixed(1)}% positive)`,
          color: 'text-blue-500',
          bgColor: 'bg-blue-500/10'
        };
      case 'community':
        return {
          icon: <Users className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-purple-500`} />,
          label: 'Community Voting',
          description: `${communityVotes.total} votes (${communityVotes.consensus.toFixed(1)}% positive)`,
          color: 'text-purple-500',
          bgColor: 'bg-purple-500/10'
        };
      case 'executable':
        return {
          icon: <CheckCircle className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-emerald-500`} />,
          label: 'Executable',
          description: 'Signal validated by community',
          color: 'text-emerald-500',
          bgColor: 'bg-emerald-500/10'
        };
      case 'rejected':
        return {
          icon: <XCircle className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-rose-500`} />,
          label: 'Rejected',
          description: 'Signal did not meet consensus requirements',
          color: 'text-rose-500',
          bgColor: 'bg-rose-500/10'
        };
      default:
        return {
          icon: <AlertTriangle className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-amber-500`} />,
          label: 'Unknown',
          description: 'Signal status unknown',
          color: 'text-amber-500',
          bgColor: 'bg-amber-500/10'
        };
    }
  };
  
  const stageInfo = getStageInfo();
  
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${stageInfo.bgColor} ${stageInfo.color} text-xs`}>
        {stageInfo.icon}
        <span>{stageInfo.label}</span>
      </div>
    );
  }
  
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
      <div className="flex items-center gap-2 mb-2">
        {stageInfo.icon}
        <span className={`font-medium ${stageInfo.color}`}>{stageInfo.label}</span>
      </div>
      <p className="text-sm text-slate-400">{stageInfo.description}</p>
      
      {/* Progress bars */}
      {stage !== 'executable' && stage !== 'rejected' && (
        <div className="mt-3 space-y-3">
          {/* Validator votes */}
          {stage === 'validator' && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Validator Consensus</span>
                <span className={validatorVotes.consensus >= 70 ? 'text-emerald-500' : 'text-slate-400'}>
                  {validatorVotes.consensus.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`absolute left-0 top-0 h-full rounded-full ${
                    validatorVotes.consensus >= 70 ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${Math.min(100, validatorVotes.consensus)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>0%</span>
                <span>Required: 70%</span>
                <span>100%</span>
              </div>
            </div>
          )}
          
          {/* Community votes */}
          {stage === 'community' && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Community Consensus</span>
                <span className={communityVotes.consensus >= 70 ? 'text-emerald-500' : 'text-slate-400'}>
                  {communityVotes.consensus.toFixed(1)}%
                </span>
              </div>
              <div className="relative h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className={`absolute left-0 top-0 h-full rounded-full ${
                    communityVotes.consensus >= 70 ? 'bg-emerald-500' : 'bg-purple-500'
                  }`}
                  style={{ width: `${Math.min(100, communityVotes.consensus)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>0%</span>
                <span>Required: 70%</span>
                <span>100%</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VotingStageIndicator;