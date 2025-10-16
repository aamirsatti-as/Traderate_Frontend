import React, {useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {
	ArrowLeft,
	Plus,
	Minus,
	Target,
	ArrowUpCircle,
	ArrowDownCircle,
	Send,
	DollarSign,
	Percent,
	Globe,
	HelpCircle,
} from "lucide-react";
import LiveCandlestickChart from "../components/LiveCandlestickChart";
import CustomSwitch from "../components/CustomSwitch";
import dayjs from "dayjs";
import {message} from "antd";
import {Loader2} from "lucide-react";
import {useQueryClient, QueryClient} from "@tanstack/react-query";
import {CreateSignalPayload, ORDER_TYPE} from "../types/signal";
import useCreateSignal from "../hooks/useCreateSignal";

type TakeProfitTarget = {
	price: string;
	allocationType: "percentage" | "amount";
	allocationValue: string;
}

type StopLossTarget = {
	price: string;
	allocationType: "percentage" | "amount";
	allocationValue: string;
}

const CreateSignalPage = () => {
	const navigate = useNavigate();
	const [selectedPair, setSelectedPair] = useState("BTCUSDT");
	const [showPairSelector, setShowPairSelector] = useState(false);
	const [signalType, setSignalType] = useState<"long" | "short">("long");
	const [entryPrice, setEntryPrice] = useState("");
	const [takeProfit, setTakeProfit] = useState<TakeProfitTarget[]>([
		{price: "", allocationType: "percentage", allocationValue: "100"},
	]);
	const [stopLoss, setStopLoss] = useState<StopLossTarget[]>([
		{price: "", allocationType: "percentage", allocationValue: "100"},
	]);
	const [description, setDescription] = useState("");
	const [timeframe, setTimeframe] = useState("15");
	const [signalDuration, setSignalDuration] = useState("1d");
	const [orderType, setOrderType] = useState<ORDER_TYPE>("MARKET");
	const [isPublic, setIsPublic] = useState(true);
	const [selectedInput, setSelectedInput] = useState<
		"entry" | "tp" | "sl" | null
	>(null);

	const {createUserSignal, signalPending} = useCreateSignal();
	const tradingPairs = [
		{symbol: "BTCUSDT", name: "Bitcoin", displaySymbol: "BTC/USDT"},
		{symbol: "ETHUSDT", name: "Ethereum", displaySymbol: "ETH/USDT"},
		{symbol: "BNBUSDT", name: "Binance Coin", displaySymbol: "BNB/USDT"},
		{symbol: "SOLUSDT", name: "Solana", displaySymbol: "SOL/USDT"},
		{symbol: "TONUSDT", name: "Toncoin", displaySymbol: "TON/USDT"},
	];

	const timeframes = [
		{value: "1", label: "1m"},
		{value: "5", label: "5m"},
		{value: "15", label: "15m"},
		{value: "60", label: "1h"},
		{value: "240", label: "4h"},
		{value: "1D", label: "1d"},
	];

	const durations = [
		{value: "1h", label: "1 Hour"},
		{value: "4h", label: "4 Hours"},
		{value: "1d", label: "1 Day"},
		{value: "3d", label: "3 Days"},
		{value: "1w", label: "1 Week"},
		{value: "1m", label: "1 Month"},
	];

	const orderTypes = [
		{
			value: "MARKET",
			label: "Market",
			description: "Market order - Immediate execution at current market price",
		},
		{
			value: "LIMIT",
			label: "Limit",
			description: "Limit order - Execute only at specified price or better",
		},
		{
			value: "STOP_LIMIT",
			label: "Stop Limit",
			description:
				"A limit order that gets activated when price reaches the stop level, then places a limit order at specified price",
		},
		{
			value: "ST0P_MARKET",
			label: "Stop Market",
			description:
				"A market order that gets activated when price reaches the stop level, then executes at market price",
		},
	];

	const getTradeDurationRange = (durationValue: string) => {
		const startDateTime = dayjs();

		// Extract number and unit
		const amount = parseInt(durationValue); // e.g., '1h' -> 1
		const unit = durationValue.replace(amount.toString(), ""); // e.g., '1h' -> 'h'

		// Map to dayjs duration units
		const unitMap: {[key: string]: dayjs.ManipulateType} = {
			h: "hour",
			d: "day",
			w: "week",
			m: "month",
		};

		const timeUnit = unitMap[unit];
		if (!timeUnit) throw new Error("Invalid duration unit");

		const endDateTime = startDateTime.add(amount, timeUnit);

		return {
			startDateTime: startDateTime.toISOString(),
			endDateTime: endDateTime.toISOString(),
		};
	};

	const handleAddTakeProfit = () => {
		setTakeProfit([
			...takeProfit,
			{price: "", allocationType: "percentage", allocationValue: ""},
		]);
	};

	const handleRemoveTakeProfit = (index: number) => {
		setTakeProfit(takeProfit.filter((_, i) => i !== index));
	};

	const handleTakeProfitChange = (
		index: number,
		field: keyof TakeProfitTarget,
		value: string
	) => {
		const newTakeProfit = [...takeProfit];
		newTakeProfit[index] = {...newTakeProfit[index], [field]: value};
		setTakeProfit(newTakeProfit);
	};

	const handleAddStopLoss = () => {
		setStopLoss([
			...stopLoss,
			{price: "", allocationType: "percentage", allocationValue: ""},
		]);
	};

	const handleRemoveStopLoss = (index: number) => {
		setStopLoss(stopLoss.filter((_, i) => i !== index));
	};

	const handleStopLossChange = (
		index: number,
		field: keyof StopLossTarget,
		value: string
	) => {
		const newStopLoss = [...stopLoss];
		newStopLoss[index] = {...newStopLoss[index], [field]: value};
		setStopLoss(newStopLoss);
	};
	const handleSubmit = async () => {
		if (!signalDuration) {
			message.info("Signal Duration is required");
			return;
		}
		const {startDateTime, endDateTime} = getTradeDurationRange(signalDuration);
		const signalData: CreateSignalPayload = {
			coin: selectedPair,
			type: signalType.toUpperCase(),
			entryPrice: entryPrice,
			takeProfitTargets: takeProfit,
			stopLossTargets: stopLoss,
			description: description,
			timeframe: timeframe,
			signalDuration: signalDuration,
			orderType: orderType,
			isPublic: isPublic,
			startDate: startDateTime,
			endDate: endDateTime,
		};
		await createUserSignal(signalData);
    setSelectedPair("BTCUSDT");
    setSignalType("long");
    setEntryPrice("");
    setTakeProfit([{price: "", allocationType: "percentage", allocationValue: "100"}]);
    setStopLoss([{price: "", allocationType: "percentage", allocationValue: "100"}]);
    setDescription("");
    setTimeframe("15");
    setSignalDuration("1d");
    setOrderType("MARKET");
    setIsPublic(true);

	};

	return (
		<div className="min-h-screen bg-slate-900 text-white">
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
						<h1 className="text-lg font-bold">Create Signal</h1>
					</div>

					<button
						onClick={handleSubmit}
						type="submit"
						disabled={signalPending}
						className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
					>
						<Send className="w-4 h-4" />
						{signalPending ? (
							<>
								<Loader2 className="w-5 h-5 animate-spin" />
								Creating Signal...
							</>
						) : (
							"Create Signal"
						)}
					</button>
				</div>
			</div>

			{/* Trading Pair Selector */}
			<div className="p-4">
				<div className="relative">
					<button
						onClick={() => setShowPairSelector(!showPairSelector)}
						className="w-full flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50"
					>
						<div className="flex items-center gap-3">
							<span className="text-lg font-bold">
								{
									tradingPairs.find((p) => p.symbol === selectedPair)
										?.displaySymbol
								}
							</span>
							<span className="text-sm text-slate-400">
								{tradingPairs.find((p) => p.symbol === selectedPair)?.name}
							</span>
						</div>
					</button>

					{showPairSelector && (
						<div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 rounded-xl border border-slate-700 shadow-lg z-50">
							{tradingPairs.map((pair) => (
								<button
									key={pair.symbol}
									onClick={() => {
										setSelectedPair(pair.symbol);
										setShowPairSelector(false);
									}}
									className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-700/50 transition-colors"
								>
									<span className="font-medium">{pair.displaySymbol}</span>
									<span className="text-sm text-slate-400">{pair.name}</span>
								</button>
							))}
						</div>
					)}
				</div>
			</div>

			{/* Timeframe Selector */}
			<div className="px-4 mb-4">
				<div className="flex gap-2 overflow-x-auto hide-scrollbar">
					{timeframes.map((tf) => (
						<button
							key={tf.value}
							onClick={() => setTimeframe(tf.value)}
							className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
								timeframe === tf.value
									? "bg-pink-500 text-white"
									: "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
							}`}
						>
							{tf.label}
						</button>
					))}
				</div>
			</div>

			{/* Live Chart */}
			<div className="bg-[#131722] border-y border-slate-800">
				<LiveCandlestickChart
					symbol={selectedPair}
					interval={timeframe}
					onPriceSelect={(price) => {
						if (!selectedInput) return;

						const formattedPrice = price.toFixed(2);

						switch (selectedInput) {
							case "entry":
								setEntryPrice(formattedPrice);
								break;
							case "tp":
								const newTakeProfit = [...takeProfit];
								newTakeProfit[0] = {
									...newTakeProfit[0],
									price: formattedPrice,
								};
								setTakeProfit(newTakeProfit);
								break;
							case "sl":
								const newStopLoss = [...stopLoss];
								newStopLoss[0] = {...newStopLoss[0], price: formattedPrice};
								setStopLoss(newStopLoss);
								break;
						}
						setSelectedInput(null);
					}}
					priceLines={{
						takeProfit: takeProfit[0]?.price
							? parseFloat(takeProfit[0].price)
							: undefined,
						stopLoss: stopLoss[0]?.price
							? parseFloat(stopLoss[0].price)
							: undefined,
						entry: entryPrice ? parseFloat(entryPrice) : undefined,
					}}
				/>
			</div>

			{/* Signal Duration */}
			<div className="px-4 mb-4">
				<label className="block text-sm text-slate-400 mb-2">
					Signal Duration
				</label>
				<div className="grid grid-cols-3 gap-2">
					{durations.map((duration) => (
						<button
							key={duration.value}
							onClick={() => setSignalDuration(duration.value)}
							className={`py-2 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${
								signalDuration === duration.value
									? "bg-pink-500 text-white"
									: "bg-slate-800/50 text-slate-400 hover:bg-slate-700/50"
							}`}
						>
							{duration.label}
						</button>
					))}
				</div>
			</div>

			{/* Signal Type */}
			<div className="px-4 py-6">
				<div className="grid grid-cols-2 gap-3">
					<button
						onClick={() => setSignalType("long")}
						className={`p-4 rounded-xl border flex items-center justify-center gap-2 transition-colors ${
							signalType === "long"
								? "bg-emerald-500/20 border-emerald-500/50 text-emerald-500"
								: "bg-slate-800/50 border-slate-700/50 text-slate-400"
						}`}
					>
						<ArrowUpCircle className="w-5 h-5" />
						Long
					</button>
					<button
						onClick={() => setSignalType("short")}
						className={`p-4 rounded-xl border flex items-center justify-center gap-2 transition-colors ${
							signalType === "short"
								? "bg-rose-500/20 border-rose-500/50 text-rose-500"
								: "bg-slate-800/50 border-slate-700/50 text-slate-400"
						}`}
					>
						<ArrowDownCircle className="w-5 h-5" />
						Short
					</button>
				</div>
			</div>

			{/* Order Type */}
			<div className="px-4 mb-4">
				<label className="block text-sm text-slate-400 mb-2">Order Type</label>
				<div className="space-y-2">
					{orderTypes.map((type) => (
						<div key={type.value} className="relative">
							<button
								onClick={() => setOrderType(type.value as any)}
								className={`w-full p-4 rounded-xl border flex items-center justify-between transition-colors ${
									orderType === type.value
										? "bg-pink-500/20 border-pink-500/50"
										: "bg-slate-800/50 border-slate-700/50"
								}`}
							>
								<div>
									<div className="font-medium">{type.label}</div>
									<div className="text-sm text-slate-400 mt-1">
										{type.description}
									</div>
								</div>
								<HelpCircle className="w-5 h-5 text-slate-400" />
							</button>
						</div>
					))}
				</div>
			</div>

			{/* Entry Price */}
			<div className="px-4 mb-4">
				<label className="block text-sm text-slate-400 mb-2">Entry Price</label>
				<div className="relative">
					<input
						type="number"
						value={entryPrice}
						onChange={(e) => setEntryPrice(e.target.value)}
						onFocus={() => setSelectedInput("entry")}
						placeholder="Click chart or enter price"
						className={`w-full bg-slate-800/50 border rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 ${
							selectedInput === "entry"
								? "border-pink-500"
								: "border-slate-700/50"
						}`}
					/>
					<Target className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
				</div>
			</div>

			{/* Take Profit Levels */}
			<div className="px-4 mb-4">
				<div className="flex items-center justify-between mb-2">
					<label className="text-sm text-slate-400">Take Profit Levels</label>
					<button
						onClick={handleAddTakeProfit}
						className="p-1 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
					>
						<Plus className="w-4 h-4 text-emerald-500" />
					</button>
				</div>
				{takeProfit.map((tp, index) => (
					<div key={index} className="relative mb-2">
						<div className="flex gap-2 mb-2">
							<div className="flex-1">
								<input
									type="number"
									value={tp.price}
									onChange={(e) =>
										handleTakeProfitChange(index, "price", e.target.value)
									}
									onFocus={() => setSelectedInput("tp")}
									placeholder={`Take Profit ${index + 1}`}
									className={`w-full bg-slate-800/50 border rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 ${
										selectedInput === "tp"
											? "border-pink-500"
											: "border-slate-700/50"
									}`}
								/>
								<ArrowUpCircle className="w-5 h-5 text-emerald-500 absolute left-4 top-3.5" />
							</div>
							<div className="flex-1">
								<div className="relative">
									<input
										type="number"
										value={tp.allocationValue}
										onChange={(e) =>
											handleTakeProfitChange(
												index,
												"allocationValue",
												e.target.value
											)
										}
										placeholder="Allocation"
										className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
									/>
									{tp.allocationType === "percentage" ? (
										<Percent className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
									) : (
										<DollarSign className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
									)}
								</div>
							</div>
							<div className="flex items-center gap-2">
								<CustomSwitch
									checked={tp.allocationType === "percentage"}
									onCheckedChange={(checked) =>
										handleTakeProfitChange(
											index,
											"allocationType",
											checked ? "percentage" : "amount"
										)
									}
									label={tp.allocationType === "percentage" ? "%" : "$"}
								/>
								{index > 0 && (
									<button
										onClick={() => handleRemoveTakeProfit(index)}
										className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
									>
										<Minus className="w-5 h-5 text-rose-500" />
									</button>
								)}
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Stop Loss Levels */}
			<div className="px-4 mb-4">
				<div className="flex items-center justify-between mb-2">
					<label className="text-sm text-slate-400">Stop Loss Levels</label>
					<button
						onClick={handleAddStopLoss}
						className="p-1 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
					>
						<Plus className="w-4 h-4 text-rose-500" />
					</button>
				</div>
				{stopLoss.map((sl, index) => (
					<div key={index} className="relative mb-2">
						<div className="flex gap-2 mb-2">
							<div className="flex-1">
								<input
									type="number"
									value={sl.price}
									onChange={(e) =>
										handleStopLossChange(index, "price", e.target.value)
									}
									onFocus={() => setSelectedInput("sl")}
									placeholder={`Stop Loss ${index + 1}`}
									className={`w-full bg-slate-800/50 border rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 ${
										selectedInput === "sl"
											? "border-pink-500"
											: "border-slate-700/50"
									}`}
								/>
								<ArrowDownCircle className="w-5 h-5 text-rose-500 absolute left-4 top-3.5" />
							</div>
							<div className="flex-1">
								<div className="relative">
									<input
										type="number"
										value={sl.allocationValue}
										onChange={(e) =>
											handleStopLossChange(
												index,
												"allocationValue",
												e.target.value
											)
										}
										placeholder="Allocation"
										className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 pl-11 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
									/>
									{sl.allocationType === "percentage" ? (
										<Percent className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
									) : (
										<DollarSign className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
									)}
								</div>
							</div>
							<div className="flex items-center gap-2">
								<CustomSwitch
									checked={sl.allocationType === "percentage"}
									onCheckedChange={(checked) =>
										handleStopLossChange(
											index,
											"allocationType",
											checked ? "percentage" : "amount"
										)
									}
									label={sl.allocationType === "percentage" ? "%" : "$"}
								/>
								{index > 0 && (
									<button
										onClick={() => handleRemoveStopLoss(index)}
										className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
									>
										<Minus className="w-5 h-5 text-rose-500" />
									</button>
								)}
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Description */}
			<div className="px-4 mb-4">
				<label className="block text-sm text-slate-400 mb-2">Description</label>
				<textarea
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					placeholder="Add signal description..."
					rows={4}
					className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/50 resize-none"
				/>
			</div>

			{/* Public Signal Toggle */}
			<div className="px-4 mb-4">
				<div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
					<div className="flex items-center gap-2">
						<Globe className="w-5 h-5 text-slate-400" />
						<span>Public Signal</span>
					</div>
					<CustomSwitch checked={isPublic} onCheckedChange={setIsPublic} />
				</div>
			</div>
		</div>
	);
};

export default CreateSignalPage;
