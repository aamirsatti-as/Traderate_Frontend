import React, { useState, useEffect, useRef } from 'react';
import { X, DollarSign, Percent, ArrowUpCircle, ArrowDownCircle, Send, Save, Target, ChevronRight, Loader2, CheckCircle } from 'lucide-react';
import { createChart, ColorType } from 'lightweight-charts';
import { useNavigate } from 'react-router-dom';
import { useResponsive } from '../lib/useResponsive';
import { executeTrade, TradeParameters } from '../lib/tradingLogic';

interface ExecuteSignalModalProps {
  onClose: () => void;
  signalData?: {
    id: string;
    pair: string;
    type: 'LONG' | 'SHORT';
    entry: string;
    takeProfit: string;
    stopLoss: string;
    analyst: {
      name: string;
      image: string;
      type: string;
    };
  };
}

const ExecuteSignalModal: React.FC<ExecuteSignalModalProps> = ({ onClose, signalData }) => {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const [amount, setAmount] = useState('');
  const [leverage, setLeverage] = useState('10');
  const [coordinatedExecution, setCoordinatedExecution] = useState(false);
  const [minimumConsensus, setMinimumConsensus] = useState(50);
  const [savePreferences, setSavePreferences] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionSuccess, setExecutionSuccess] = useState(false);
  const [executionMessage, setExecutionMessage] = useState('');
  const chartContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Adjust chart height based on screen size
    const chartHeight = isMobile ? 180 : isTablet ? 250 : 300;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#131722' },
        textColor: '#94a3b8',
        fontSize: isMobile ? 10 : 12,
      },
      grid: {
        vertLines: { color: 'rgba(148, 163, 184, 0.1)' },
        horzLines: { color: 'rgba(148, 163, 184, 0.1)' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartHeight,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: 'rgba(148, 163, 184, 0.2)',
        fixLeftEdge: true,
        fixRightEdge: true,
      },
      rightPriceScale: {
        borderColor: 'rgba(148, 163, 184, 0.2)',
        scaleMargins: {
          top: 0.2,
          bottom: 0.2,
        },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#94a3b8',
          labelBackgroundColor: '#1e293b',
        },
        horzLine: {
          color: '#94a3b8',
          labelBackgroundColor: '#1e293b',
        },
      },
      handleScroll: false,
      handleScale: false,
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#ef4444',
      borderUpColor: '#10b981',
      borderDownColor: '#ef4444',
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    });

    // Add price lines with enhanced styling
    candlestickSeries.createPriceLine({
      price: parseFloat(signalData?.takeProfit?.replace(/,/g, '') || '48500'),
      color: '#10b981',
      lineWidth: 2,
      lineStyle: 2,
      axisLabelVisible: true,
      title: 'Take Profit',
      axisLabelTextColor: '#FFFFFF',
      axisLabelBackgroundColor: 'rgba(16, 185, 129, 0.35)',
    });

    candlestickSeries.createPriceLine({
      price: parseFloat(signalData?.stopLoss?.replace(/,/g, '') || '42500'),
      color: '#ef4444',
      lineWidth: 2,
      lineStyle: 2,
      axisLabelVisible: true,
      title: 'Stop Loss',
      axisLabelTextColor: '#FFFFFF',
      axisLabelBackgroundColor: 'rgba(239, 68, 68, 0.35)',
    });

    candlestickSeries.createPriceLine({
      price: parseFloat(signalData?.entry?.replace(/,/g, '') || '45000'),
      color: '#60a5fa',
      lineWidth: 2,
      lineStyle: 0,
      axisLabelVisible: true,
      title: 'Entry',
      axisLabelTextColor: '#FFFFFF',
      axisLabelBackgroundColor: 'rgba(96, 165, 250, 0.35)',
    });

    const data = generateSampleData();
    candlestickSeries.setData(data);

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: isMobile ? 180 : isTablet ? 250 : 300,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [signalData, isMobile, isTablet]);

  const generateSampleData = () => {
    const data = [];
    let time = new Date(Date.now() - (100 * 15 * 60 * 1000));
    let basePrice = parseFloat(signalData?.entry?.replace(/,/g, '') || '45000');
    const volatility = basePrice * 0.02;

    for (let i = 0; i < 100; i++) {
      const open = basePrice + (Math.random() - 0.5) * volatility;
      const close = basePrice + (Math.random() - 0.5) * volatility;
      const high = Math.max(open, close) + Math.random() * volatility * 0.5;
      const low = Math.min(open, close) - Math.random() * volatility * 0.5;

      data.push({
        time: time.getTime() / 1000,
        open,
        high,
        low,
        close
      });

      time = new Date(time.getTime() + 15 * 60 * 1000);
      basePrice = close;
    }

    return data;
  };

  const handleExecute = async () => {
    if (!amount || !leverage || !signalData) {
      setExecutionMessage('Please fill in all required fields');
      return;
    }

    setIsExecuting(true);
    setExecutionMessage('');

    try {
      // Prepare trade parameters
      const tradeParams: TradeParameters = {
        pair: signalData.pair,
        type: signalData.type,
        amount,
        leverage,
        entryPrice: signalData.entry.replace(/,/g, ''),
        takeProfit: signalData.takeProfit.replace(/,/g, ''),
        stopLoss: signalData.stopLoss.replace(/,/g, ''),
        orderType: 'market',
        coordinatedExecution,
        minimumConsensus
      };

      // Execute trade
      const result = await executeTrade(tradeParams);

      // Save preferences if selected
      if (savePreferences) {
        localStorage.setItem('signalPreferences', JSON.stringify({
          coordinatedExecution,
          minimumConsensus
        }));
      }

      if (result.success) {
        setExecutionSuccess(true);
        setExecutionMessage('Trade executed successfully!');
        
        // Show success message for 2 seconds before closing
        setTimeout(() => {
          onClose();
          navigate('/portfolio');
        }, 2000);
      } else {
        setExecutionSuccess(false);
        setExecutionMessage(result.message || 'Failed to execute trade');
        setIsExecuting(false);
      }
    } catch (error) {
      console.error('Failed to execute trade:', error);
      setExecutionSuccess(false);
      setExecutionMessage(error instanceof Error ? error.message : 'An unexpected error occurred');
      setIsExecuting(false);
    }
  };

  // Split trading pair into base and quote currencies
  const [baseCurrency, quoteCurrency] = (signalData?.pair || 'BTC/USDT').split('/');

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center p-2 z-[60] overflow-y-auto">
      <div className={`w-full ${isMobile ? 'max-w-full' : isTablet ? 'max-w-2xl' : 'max-w-3xl'} bg-slate-900/95 backdrop-blur-2xl rounded-2xl overflow-hidden animate-in fade-in slide-in-from-bottom duration-300 border border-slate-700/50 shadow-2xl shadow-pink-500/10 my-2`}>
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 px-3 sm:px-6 py-3 border-b border-slate-700/50">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg font-bold text-white">{baseCurrency}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="text-base text-slate-300">{quoteCurrency}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  signalData?.type === 'LONG' 
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {signalData?.type}
                </span>
              </div>
              <div className="text-xs text-slate-400">
                Execute trade with optimal parameters
              </div>
            </div>
            <button 
              onClick={onClose}
              className="absolute top-3 right-3 p-2 rounded-full hover:bg-slate-700/50 transition-colors group"
              disabled={isExecuting}
            >
              <X className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-6 space-y-3 sm:space-y-6 overflow-y-auto max-h-[80vh]">
          {/* Chart */}
          <div className="bg-[#131722] rounded-xl border border-slate-700/50 overflow-hidden shadow-inner">
            <div ref={chartContainerRef} className="w-full" style={{ height: isMobile ? '180px' : isTablet ? '250px' : '300px' }} />
          </div>

          {/* Signal Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-800/50 backdrop-blur-sm p-3 rounded-xl border border-slate-700/30">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-slate-300">Entry Price</span>
              </div>
              <div className="text-base font-medium text-blue-500">${signalData?.entry || '45,000'}</div>
              <div className="text-xs text-blue-400 mt-1">Current market price</div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm p-3 rounded-xl border border-slate-700/30">
              <div className="flex items-center gap-2 mb-1">
                <ArrowUpCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-slate-300">Take Profit</span>
              </div>
              <div className="text-base font-medium text-emerald-500">${signalData?.takeProfit || '48,500'}</div>
              <div className="text-xs text-emerald-400 mt-1">+18.75% potential gain</div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-3 rounded-xl border border-slate-700/30">
              <div className="flex items-center gap-2 mb-1">
                <ArrowDownCircle className="w-4 h-4 text-rose-500" />
                <span className="text-xs text-slate-300">Stop Loss</span>
              </div>
              <div className="text-base font-medium text-rose-500">${signalData?.stopLoss || '42,500'}</div>
              <div className="text-xs text-rose-400 mt-1">-9.37% max loss</div>
            </div>
          </div>

          {/* Signal Options */}
          <div className="bg-slate-800/50 backdrop-blur-sm p-3 sm:p-6 rounded-xl border border-slate-700/30 space-y-3 sm:space-y-4">
            <h4 className="text-base sm:text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Signal Options
            </h4>
            
            {/* Coordinated Execution */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Coordinated Execution</div>
                <div className="text-xs text-slate-400">Execute together with signal creator</div>
              </div>
              <button
                onClick={() => setCoordinatedExecution(!coordinatedExecution)}
                className={`w-12 h-6 rounded-full transition-all duration-300 ${
                  coordinatedExecution ? 'bg-gradient-to-r from-pink-500 to-purple-600' : 'bg-slate-700'
                }`}
                disabled={isExecuting}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow-lg transition-all duration-300 transform ${
                    coordinatedExecution ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Minimum Consensus */}
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <div className="font-medium text-sm">Minimum Consensus</div>
                  <div className="text-xs text-slate-400">Required community agreement</div>
                </div>
                <span className="text-xs font-medium text-pink-500">{minimumConsensus}%</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={minimumConsensus}
                  onChange={(e) => setMinimumConsensus(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer 
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 
                    [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full 
                    [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-pink-500 
                    [&::-webkit-slider-thumb]:to-purple-600 [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-pink-500/20"
                  disabled={isExecuting}
                />
                <div className="absolute -bottom-5 left-0 right-0 flex justify-between text-xs text-slate-400">
                  <span>Low Risk</span>
                  <span>Balanced</span>
                  <span>High Reward</span>
                </div>
              </div>
            </div>

            {/* Save Preferences */}
            <div className="flex items-center gap-3 pt-4">
              <input
                type="checkbox"
                id="save-preferences"
                checked={savePreferences}
                onChange={(e) => setSavePreferences(e.target.checked)}
                className="w-4 h-4 rounded-md border-slate-600 bg-slate-700 text-pink-500 
                  focus:ring-pink-500 focus:ring-offset-0 focus:ring-offset-transparent"
                disabled={isExecuting}
              />
              <label htmlFor="save-preferences" className="text-xs text-slate-300">
                Save preferences for next time
              </label>
            </div>
          </div>

          {/* Trade Amount & Leverage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <label className="block text-xs text-slate-400 mb-1">Trade Amount</label>
              <div className="relative group">
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-slate-800/50 rounded-xl px-4 py-2 pl-9 text-white 
                    placeholder:text-slate-500 border border-slate-700/50 focus:outline-none 
                    focus:ring-2 focus:ring-pink-500/50 transition-all group-hover:border-pink-500/50"
                  placeholder="Enter amount"
                  disabled={isExecuting}
                />
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 group-hover:text-pink-500 transition-colors" />
              </div>
            </div>

            <div className="relative">
              <label className="block text-xs text-slate-400 mb-1">Leverage</label>
              <div className="relative group">
                <input
                  type="text"
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className="w-full bg-slate-800/50 rounded-xl px-4 py-2 pl-9 text-white 
                    placeholder:text-slate-500 border border-slate-700/50 focus:outline-none 
                    focus:ring-2 focus:ring-pink-500/50 transition-all group-hover:border-pink-500/50"
                  placeholder="Enter leverage"
                  disabled={isExecuting}
                />
                <Percent className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 group-hover:text-pink-500 transition-colors" />
              </div>
            </div>
          </div>

          {/* Error/Success Message */}
          {executionMessage && (
            <div className={`p-3 rounded-xl ${
              executionSuccess 
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
            }`}>
              <div className="flex items-center gap-2">
                {executionSuccess ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <X className="w-4 h-4" />
                )}
                <span className="text-sm">{executionMessage}</span>
              </div>
            </div>
          )}

          <button
            onClick={handleExecute}
            disabled={isExecuting || !amount || !leverage}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-xl 
              font-medium hover:opacity-90 transition-all transform hover:scale-[0.99] 
              active:scale-[0.97] flex items-center justify-center gap-2 group shadow-xl 
              shadow-pink-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExecuting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-sm">Executing Trade...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span className="text-sm">Execute Now</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-3 sm:px-6 py-3 border-t border-slate-700/50">
          <p className="text-xs text-slate-400 text-center">
            Please confirm your trade details before execution
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExecuteSignalModal;