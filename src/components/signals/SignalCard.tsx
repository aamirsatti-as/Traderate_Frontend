import React, {useState, useRef, useEffect} from "react";
import {motion, AnimatePresence} from "framer-motion";
import {
	Star,
	MessageCircle,
	ArrowUpCircle,
	ArrowDownCircle,
	Target,
	Users,
	Scale,
	Share2,
	ThumbsUp,
	ThumbsDown,
	MoreVertical,
	Brain,
	ChevronLeft,
	ArrowRight,
} from "lucide-react";
import LiveCandlestickChart from "../LiveCandlestickChart";
import SignalAnalysisModal from "./SignalAnalysisModal";
import {useResponsive} from "../../lib/useResponsive";
import VotingStageIndicator from "./VotingStageIndicator";
import {getSignalVotingStatus} from "../../lib/votingSystem";
import ShareModal from "../ShareModal";
import {Signals} from "../../types/signal";
import {getDecodedUserToken} from "../../utils";
import useAddUserVote from "../../hooks/useAddUserVote";

interface SignalCardProps {
	signal: Signals;
	onClick?: () => void;
	isSignalsPage?: boolean;
}

const SignalCard: React.FC<SignalCardProps> = ({
	signal,
	onClick,
	isSignalsPage = false,
}) => {
	const {isMobile} = useResponsive();
	const [showActions, setShowActions] = useState(false);
	const [isFlipped, setIsFlipped] = useState(false);
	const [showAnalysis, setShowAnalysis] = useState(false);
	const [showShareModal, setShowShareModal] = useState(false);
	const pressTimer = useRef<NodeJS.Timeout>();
	const chartRef = useRef<HTMLDivElement>(null);
	const user = getDecodedUserToken();
	const {createUserVote} = useAddUserVote();
	const [messages] = useState([
		{
			user: "Michael Chen",
			text: "Volume is picking up nicely on this setup 📈",
			time: "2m ago",
			image:
				"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=faces",
		},
		{
			user: "Emma Wilson",
			text: "RSI confirms the entry point, looking solid! 🎯",
			time: "5m ago",
			image:
				"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=32&h=32&fit=crop&crop=faces",
		},
	]);

	const aiAnalysis = {
		sentiment: "Highly Bullish",
		confidence: 92,
		keyPoints: [
			"Strong momentum indicators",
			"Volume confirmation",
			"Key support level",
			"Positive market sentiment",
		],
		risks: ["Market volatility", "Potential resistance at $48,500"],
	};

	// Get voting status for this signal
	const voteData = getSignalVotingStatus(signal.id);

	const handlePressStart = () => {
		pressTimer.current = setTimeout(() => {
			setShowAnalysis(true);
		}, 2000); // 2 seconds long press
	};

	const handlePressEnd = () => {
		if (pressTimer.current) {
			clearTimeout(pressTimer.current);
		}
	};

	useEffect(() => {
		return () => {
			if (pressTimer.current) {
				clearTimeout(pressTimer.current);
			}
		};
	}, []);

	const calculateRiskRewardRatio = () => {
		const potentialProfit = signal.takeProfit - signal.entryPrice;
		const potentialLoss = signal.entryPrice - signal.stopLoss;
		const ratio = Math.abs(potentialProfit / potentialLoss).toFixed(1);
		return `1:${ratio}`;
	};

	const handleCardClick = (e: React.MouseEvent) => {
		if (!onClick) {
			setIsFlipped(!isFlipped);
		} else {
			onClick();
		}
	};
	const handleVote = (type: "like" | "dislike") => {
		if (!user || !signal?.id) return;

		createUserVote({
			userId: user.userId,
			signalId: signal.id,
			type,
		});
	};
	const handleActionClick = (e: React.MouseEvent, action: string) => {
		e.stopPropagation();
		setShowActions(false);

		switch (action) {
			case "share":
				setShowShareModal(true);
				break;
			case "like":
				handleVote("like");
				break;
			case "dislike":
				handleVote("dislike");
				break;
			case "chat":
				console.log("Open chat");
				break;
		}
	};

	return (
		<>
			<div
				className="relative"
				style={{perspective: "1000px"}}
				onMouseDown={handlePressStart}
				onMouseUp={handlePressEnd}
				onMouseLeave={handlePressEnd}
				onTouchStart={handlePressStart}
				onTouchEnd={handlePressEnd}
			>
				<motion.div
					initial={false}
					animate={{rotateY: isFlipped ? 180 : 0}}
					transition={{
						duration: 0.6,
						type: "spring",
						stiffness: 500,
						damping: 30,
					}}
					style={{transformStyle: "preserve-3d"}}
					onClick={handleCardClick}
					className="relative w-full cursor-pointer"
				>
					{/* Front of card */}
					<motion.div
						style={{backfaceVisibility: "hidden"}}
						className={`bg-[#131722] backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden ${
							isFlipped ? "absolute inset-0" : ""
						}`}
					>
						{/* Voting Stage Indicator */}
						<div className="absolute top-2 right-2 z-10">
							<VotingStageIndicator voteData={voteData} compact={true} />
						</div>

						{/* Consensus Bars */}
						<div className="px-4 pt-4">
							{/* Validators Bar */}
							<div className="mb-1">
								<div className="flex justify-between items-center text-xs mb-1">
									<span>Validators</span>
									<div className="flex items-center gap-2">
										<span className="text-pink-500">
											{signal.user.consensus}% Bullish
										</span>
										<span className="text-slate-500">123 verified</span>
									</div>
								</div>
								<div className="relative h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
									<div
										className="absolute left-0 top-0 h-full bg-emerald-500 rounded-full"
										style={{width: `${signal.user.consensus}%`}}
									/>
									<div
										className="absolute right-0 top-0 h-full bg-rose-500 rounded-full"
										style={{width: `${100 - signal.user.consensus}%`}}
									/>
								</div>
							</div>

							{/* Community Bar */}
							<div className="mb-2">
								<div className="flex justify-between items-center text-xs mb-1">
									<span>Community</span>
									<div className="flex items-center gap-2">
										<span className="text-emerald-500">
											{signal.community.consensus}% Bullish +9%
										</span>
										<span className="text-slate-500">
											{signal.community.votes} votes
										</span>
									</div>
								</div>
								<div className="relative h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
									<div
										className="absolute left-0 top-0 h-full bg-blue-500 rounded-full"
										style={{width: `${signal.community.consensus}%`}}
									/>
								</div>
							</div>
						</div>

						{/* Analyst Profile */}
						<div className="p-4 flex items-center gap-3">
							<div className="relative">
								<div
									className={`${
										isMobile ? "w-10 h-10" : "w-12 h-12"
									} rounded-full ring-2 bg-gradient-to-r from-pink-500 to-purple-600 p-0.5`}
								>
									<img
										src={signal.user.image}
										alt={signal.user.name}
										className="w-full h-full rounded-full object-cover"
									/>
								</div>
								<div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
									<Star className="w-3 h-3 text-white" />
								</div>
							</div>
							<div>
								<div className="font-medium">{signal.user.name}</div>
								<div className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 inline-block mt-1">
									{signal.user.badge}
								</div>
							</div>
						</div>

						{/* Chart */}
						<div className="relative mx-4 rounded-lg border border-slate-700/30 overflow-hidden">
							{/* Action buttons positioned on the left side of the chart */}
							<div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-2">
								<button
									onClick={(e) => handleActionClick(e, "like")}
									className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-700/50 hover:bg-slate-700 transition-colors"
								>
									<ThumbsUp className="w-4 h-4 text-emerald-400" />
								</button>
								<button
									onClick={(e) => handleActionClick(e, "dislike")}
									className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-700/50 hover:bg-slate-700 transition-colors"
								>
									<ThumbsDown className="w-4 h-4 text-rose-400" />
								</button>
								<button
									onClick={(e) => handleActionClick(e, "share")}
									className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-700/50 hover:bg-slate-700 transition-colors"
								>
									<Share2 className="w-4 h-4 text-blue-400" />
								</button>
								<button
									onClick={(e) => handleActionClick(e, "chat")}
									className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-700/50 hover:bg-slate-700 transition-colors"
								>
									<MessageCircle className="w-4 h-4 text-purple-400" />
								</button>
							</div>

							<LiveCandlestickChart
								symbol={signal.pair.replace("/", "")}
								interval="15"
								priceLines={{
									takeProfit: signal.takeProfit,
									stopLoss: signal.stopLoss,
									entry: signal.entryPrice,
								}}
							/>
						</div>

						{/* Signal Info */}
						<div className="p-4 border-t border-slate-700/50">
							<div className="flex items-center gap-2 mb-2">
								<h3
									className={`${isMobile ? "text-base" : "text-lg"} font-bold`}
								>
									{signal.pair}
								</h3>
								<div
									className={`text-sm px-2 py-0.5 rounded-full ${
										signal.type === "LONG"
											? "bg-emerald-500/20 text-emerald-400"
											: "bg-rose-500/20 text-rose-400"
									}`}
								>
									{signal.type}
								</div>
							</div>
							<p className="text-sm text-slate-400 mb-4">
								{signal.description}
							</p>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-4 text-sm">
									<div className="flex items-center gap-1">
										<Target className="w-4 h-4 text-blue-500" />
										<span className="text-blue-400">
											${signal.entryPrice.toLocaleString()}
										</span>
									</div>
									<div className="flex items-center gap-1">
										<ArrowUpCircle className="w-4 h-4 text-emerald-500" />
										<span className="text-emerald-400">
											+
											{(
												((signal.takeProfit - signal.entryPrice) /
													signal.entryPrice) *
												100
											).toFixed(1)}
											%
										</span>
									</div>
									<div className="flex items-center gap-1">
										<ArrowDownCircle className="w-4 h-4 text-rose-500" />
										<span className="text-rose-400">
											-
											{(
												((signal.entryPrice - signal.stopLoss) /
													signal.entryPrice) *
												100
											).toFixed(1)}
											%
										</span>
									</div>
									<div className="flex items-center gap-1">
										<Scale className="w-4 h-4 text-purple-500" />
										<span className="text-purple-400">
											{calculateRiskRewardRatio()}
										</span>
									</div>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Back of card */}
					<motion.div
						style={{
							backfaceVisibility: "hidden",
							transform: "rotateY(180deg)",
							height: "100%",
						}}
						className={`bg-[#131722] backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden ${
							!isFlipped ? "absolute inset-0" : ""
						}`}
					>
						<div className="p-4">
							<div className="flex items-center justify-between mb-6">
								<button
									onClick={(e) => {
										e.stopPropagation();
										setIsFlipped(false);
									}}
									className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
								>
									<ChevronLeft className="w-5 h-5" />
									Back
								</button>
								<button className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-sm font-medium">
									Join Signal
								</button>
							</div>

							{/* AI Analysis */}
							<div className="mb-6">
								<div className="flex items-center gap-2 mb-4">
									<Brain className="w-5 h-5 text-purple-500" />
									<h3 className="font-medium">AI Analysis</h3>
								</div>

								<div className="space-y-4">
									<div className="bg-slate-800/50 rounded-lg p-4">
										<div className="flex items-center justify-between mb-2">
											<span className="text-sm text-slate-400">Sentiment</span>
											<span className="text-emerald-400">
												{aiAnalysis.sentiment}
											</span>
										</div>
										<div className="flex items-center justify-between">
											<span className="text-sm text-slate-400">Confidence</span>
											<span className="text-emerald-400">
												{aiAnalysis.confidence}%
											</span>
										</div>
									</div>

									<div className="space-y-2">
										<h4 className="text-sm text-slate-400">Key Points</h4>
										<ul className="space-y-1">
											{aiAnalysis.keyPoints.map((point, index) => (
												<li
													key={index}
													className="flex items-center gap-2 text-sm"
												>
													<div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
													{point}
												</li>
											))}
										</ul>
									</div>

									<div className="space-y-2">
										<h4 className="text-sm text-slate-400">Risk Factors</h4>
										<ul className="space-y-1">
											{aiAnalysis.risks.map((risk, index) => (
												<li
													key={index}
													className="flex items-center gap-2 text-sm"
												>
													<div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
													{risk}
												</li>
											))}
										</ul>
									</div>
								</div>
							</div>

							{/* Signal Chat */}
							<div>
								<div className="flex items-center gap-2 mb-4">
									<MessageCircle className="w-5 h-5 text-blue-500" />
									<h3 className="font-medium">Signal Chat</h3>
								</div>

								<div className="space-y-3">
									{messages.map((message, index) => (
										<div key={index} className="bg-slate-800/50 rounded-lg p-3">
											<div className="flex items-center gap-2 mb-2">
												<img
													src={message.image}
													alt={message.user}
													className="w-6 h-6 rounded-full"
												/>
												<span className="font-medium text-sm">
													{message.user}
												</span>
												<span className="text-xs text-slate-400 ml-auto">
													{message.time}
												</span>
											</div>
											<p className="text-sm">{message.text}</p>
										</div>
									))}
								</div>
							</div>
						</div>
					</motion.div>
				</motion.div>
			</div>

			<SignalAnalysisModal
				isOpen={showAnalysis}
				onClose={() => setShowAnalysis(false)}
				signal={signal}
			/>

			<ShareModal
				isOpen={showShareModal}
				onClose={() => setShowShareModal(false)}
				chartRef={chartRef}
				signalDetails={{
					pair: signal.pair,
					type: signal.type,
					entry: signal.entryPrice.toLocaleString(),
					// takeProfit: signal.takeProfit.toLocaleString(),
					// stopLoss: signal.stopLoss.toLocaleString(),
					consensus: `${signal.community.consensus}%`,
				}}
			/>
		</>
	);
};

export default SignalCard;
