import React from 'react';
import { ArrowUpCircle, ArrowDownCircle, Target, Clock, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TradeResult } from '../../lib/tradingLogic';

interface ActiveTradeCardProps {
  trade: TradeResult;
  onClick?: () => void;
}

const ActiveTradeCard: React.FC<ActiveTradeCardProps> = ({ trade, onClick }) => {
  const navigate = useNavigate();
  
  if (!trade.details) {
    return null;
  }
  
  const { pair, type, entryPrice, currentPrice, takeProfit, stopLoss, amount, leverage } = trade.details;
  
  // Calculate current profit/loss
  const calculatePnL = () => {
    if (!currentPrice) return 0;
    
    if (type === 'LONG') {
      return ((currentPrice - entryPrice) / entryPrice) * amount * leverage;
    } else {
      return ((entryPrice - currentPrice) / entryPrice) * amount * leverage;
    }
  };
  
  const pnl = calculatePnL();
  const pnlPercent = (pnl / amount) * 100;
  const isProfitable = pnl > 0;
  
  // Calculate progress towards take profit or stop loss
  const calculateProgress = () => {
    if (!currentPrice) return 0;
    
    if (type === 'LONG') {
      if (currentPrice <= entryPrice) {
        // Price is below entry, calculate progress towards stop loss
        return Math.min(100, Math.max(0, (entryPrice - currentPrice) / (entryPrice - stopLoss) * 100));
      } else {
        // Price is above entry, calculate progress towards take profit
        return Math.min(100, Math.max(0, (currentPrice - entryPrice) / (takeProfit - entryPrice) * 100));
      }
    } else {
      if (currentPrice >= entryPrice) {
        // Price is above entry, calculate progress towards stop loss
        return Math.min(100, Math.max(0, (currentPrice - entryPrice) / (stopLoss - entryPrice) * 100));
      } else {
        // Price is below entry, calculate progress towards take profit
        return Math.min(100, Math.max(0, (entryPrice - currentPrice) / (entryPrice - takeProfit) * 100));
      }
    }
  };
  
  const progress = calculateProgress();
  
  return (
    <div 
      onClick={onClick}
      className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 hover:bg-slate-800/70 transition-colors cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold">{pair}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              type === 'LONG' 
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-rose-500/20 text-rose-400'
            }`}>
              {type}
            </span>
          </div>
          <div className="text-sm text-slate-400 mt-1">
            {leverage}x Leverage • ${amount.toLocaleString()} Position
          </div>
        </div>
        <div className="text-right">
          <div className={`font-bold ${isProfitable ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isProfitable ? '+' : ''}{pnl.toFixed(2)} USD
          </div>
          <div className={`text-sm ${isProfitable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isProfitable ? '+' : ''}{pnlPercent.toFixed(2)}%
          </div>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="mb-4">
        <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
          {type === 'LONG' ? (
            <>
              {/* For LONG positions */}
              <div 
                className="absolute left-0 top-0 h-full bg-rose-500 rounded-full"
                style={{ width: `${Math.min(50, progress)}%` }}
              />
              <div 
                className="absolute left-[50%] top-0 h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.max(0, progress - 50)}%` }}
              />
              {/* Entry marker */}
              <div className="absolute left-[50%] top-0 h-full w-0.5 bg-white" />
            </>
          ) : (
            <>
              {/* For SHORT positions */}
              <div 
                className="absolute right-0 top-0 h-full bg-rose-500 rounded-full"
                style={{ width: `${Math.min(50, progress)}%` }}
              />
              <div 
                className="absolute right-[50%] top-0 h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.max(0, progress - 50)}%` }}
              />
              {/* Entry marker */}
              <div className="absolute right-[50%] top-0 h-full w-0.5 bg-white" />
            </>
          )}
        </div>
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>{type === 'LONG' ? 'Stop Loss' : 'Take Profit'}</span>
          <span>Entry</span>
          <span>{type === 'LONG' ? 'Take Profit' : 'Stop Loss'}</span>
        </div>
      </div>
      
      {/* Price details */}
      <div className="grid grid-cols-3 gap-2 text-sm">
        <div>
          <div className="text-slate-400">Entry</div>
          <div className="font-medium">${entryPrice.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-slate-400">Current</div>
          <div className={`font-medium ${
            currentPrice && currentPrice > entryPrice ? 'text-emerald-500' : 
            currentPrice && currentPrice < entryPrice ? 'text-rose-500' : ''
          }`}>
            ${currentPrice?.toLocaleString() || entryPrice.toLocaleString()}
          </div>
        </div>
        <div>
          <div className="text-slate-400">{type === 'LONG' ? 'Take Profit' : 'Stop Loss'}</div>
          <div className="font-medium">
            ${(type === 'LONG' ? takeProfit : stopLoss).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveTradeCard;