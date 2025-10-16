import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, Users, Loader2, CheckCircle, XCircle, AlertTriangle, Award } from 'lucide-react';
import { voteOnSignal, checkUserVote, checkIsValidator, getSignalVotingStatus, Voter } from '../../lib/votingSystem';
import { useAuthStore } from '../../lib/store';
import { recordVoteOutcome } from '../../lib/reputationSystem';

interface SignalVotingControlsProps {
  signalId: string;
  onVoteComplete?: () => void;
}

const SignalVotingControls: React.FC<SignalVotingControlsProps> = ({
  signalId,
  onVoteComplete
}) => {
  const { user } = useAuthStore();
  const [isVoting, setIsVoting] = useState(false);
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
  const [voteStatus, setVoteStatus] = useState<'success' | 'error' | null>(null);
  const [message, setMessage] = useState('');
  const [isValidator, setIsValidator] = useState(false);
  const [showReputationInfo, setShowReputationInfo] = useState(false);
  
  // Get current vote data
  const voteData = getSignalVotingStatus(signalId);
  
  useEffect(() => {
    // Check if user has already voted
    if (user?.email) {
      const userId = user.email;
      const existingVote = checkUserVote(userId, signalId);
      if (existingVote) {
        setUserVote(existingVote);
      }
      
      // Check if user is a validator
      const validatorStatus = checkIsValidator(userId);
      setIsValidator(validatorStatus);
    }
  }, [user, signalId]);
  
  const handleVote = async (voteType: 'up' | 'down') => {
    if (!user?.email || isVoting || userVote) return;
    
    setIsVoting(true);
    setMessage('');
    
    try {
      // Create voter object
      const voter: Voter = {
        id: user.email,
        type: isValidator ? 'validator' : 'regular',
        reputation: 85, // Demo value
        successRate: 92  // Demo value
      };
      
      // Record vote
      voteOnSignal(signalId, voter, voteType);
      
      // Record vote for reputation system
      // In a real app, this would be updated when the signal is completed
      // For demo purposes, we'll simulate a successful vote
      const simulatedSuccess = Math.random() > 0.3; // 70% chance of success
      recordVoteOutcome(simulatedSuccess, voteType);
      
      // Update UI
      setUserVote(voteType);
      setVoteStatus('success');
      setMessage(isValidator 
        ? 'Your validator vote has been recorded! +5 reputation points if correct.' 
        : 'Your vote has been recorded! +5 reputation points if correct.');
      
      // Notify parent component
      if (onVoteComplete) {
        onVoteComplete();
      }
    } catch (error) {
      console.error('Voting error:', error);
      setVoteStatus('error');
      setMessage('Failed to record your vote. Please try again.');
    } finally {
      setIsVoting(false);
    }
  };
  
  // Determine if signal is in validator stage and user is not a validator
  const isValidatorStageAndUserNotValidator = 
    voteData?.stage === 'validator' && !isValidator;
  
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border-t border-slate-700/50 p-4">
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-400" />
            <span className="text-sm">
              {voteData?.stage === 'validator' 
                ? 'Validator Voting' 
                : voteData?.stage === 'community'
                ? 'Community Voting'
                : voteData?.stage === 'executable'
                ? 'Signal Executable'
                : voteData?.stage === 'rejected'
                ? 'Signal Rejected'
                : 'Awaiting Votes'}
            </span>
            
            {isValidator && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400">
                Validator
              </span>
            )}
          </div>
          
          <div className="text-sm text-slate-400">
            {voteData?.stage === 'validator' 
              ? `${voteData.validatorVotes.total} validators voted`
              : voteData?.stage === 'community'
              ? `${voteData.communityVotes.total} community votes`
              : ''}
          </div>
        </div>
        
        {/* Progress bar for current stage */}
        {(voteData?.stage === 'validator' || voteData?.stage === 'community') && (
          <div className="mt-2">
            <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`absolute left-0 top-0 h-full rounded-full ${
                  voteData.stage === 'validator'
                    ? 'bg-blue-500'
                    : 'bg-purple-500'
                }`}
                style={{ 
                  width: `${voteData.stage === 'validator' 
                    ? voteData.validatorVotes.consensus 
                    : voteData.communityVotes.consensus}%` 
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>0%</span>
              <span>Required: 70%</span>
              <span>100%</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Reputation info */}
      {(voteData?.stage === 'validator' || voteData?.stage === 'community') && !userVote && (
        <div className="mb-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400">
              Voting correctly earns you +5 reputation points
            </span>
          </div>
        </div>
      )}
      
      {/* Status message */}
      {message && (
        <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${
          voteStatus === 'success' 
            ? 'bg-emerald-500/10 text-emerald-400' 
            : 'bg-rose-500/10 text-rose-400'
        }`}>
          {voteStatus === 'success' 
            ? <CheckCircle className="w-4 h-4" /> 
            : <AlertTriangle className="w-4 h-4" />}
          <span className="text-sm">{message}</span>
        </div>
      )}
      
      {/* Voting buttons */}
      {(voteData?.stage === 'validator' || voteData?.stage === 'community') && (
        <div className="flex justify-between">
          <button
            onClick={() => handleVote('down')}
            disabled={isVoting || userVote !== null || isValidatorStageAndUserNotValidator}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-colors ${
              userVote === 'down'
                ? 'bg-rose-500/20 text-rose-500'
                : isValidatorStageAndUserNotValidator
                ? 'bg-slate-700/30 text-slate-500 cursor-not-allowed'
                : 'bg-slate-700/50 hover:bg-slate-700 text-slate-300'
            }`}
          >
            {isVoting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <ThumbsDown className="w-5 h-5" />
                <span>Reject Signal</span>
              </>
            )}
          </button>
          
          <div className="w-4"></div>
          
          <button
            onClick={() => handleVote('up')}
            disabled={isVoting || userVote !== null || isValidatorStageAndUserNotValidator}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-colors ${
              userVote === 'up'
                ? 'bg-emerald-500/20 text-emerald-500'
                : isValidatorStageAndUserNotValidator
                ? 'bg-slate-700/30 text-slate-500 cursor-not-allowed'
                : 'bg-slate-700/50 hover:bg-slate-700 text-slate-300'
            }`}
          >
            {isVoting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <ThumbsUp className="w-5 h-5" />
                <span>Approve Signal</span>
              </>
            )}
          </button>
        </div>
      )}
      
      {/* Message for non-validators during validator stage */}
      {isValidatorStageAndUserNotValidator && (
        <div className="mt-3 text-sm text-slate-400 text-center">
          This signal is currently in the validator stage. Only validators can vote at this time.
        </div>
      )}
      
      {/* Message for executable or rejected signals */}
      {(voteData?.stage === 'executable' || voteData?.stage === 'rejected') && (
        <div className={`p-3 rounded-lg flex items-center gap-2 ${
          voteData.stage === 'executable' 
            ? 'bg-emerald-500/10 text-emerald-400' 
            : 'bg-rose-500/10 text-rose-400'
        }`}>
          {voteData.stage === 'executable' 
            ? <CheckCircle className="w-5 h-5" /> 
            : <XCircle className="w-5 h-5" />}
          <span>
            {voteData.stage === 'executable' 
              ? 'This signal has been validated by the community and is ready to execute.' 
              : 'This signal was rejected by the community.'}
          </span>
        </div>
      )}
    </div>
  );
};

export default SignalVotingControls;