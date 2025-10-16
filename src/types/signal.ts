export type CreateSignalResponse = {
	message: string;
	success: boolean;
	data: Signals;
};

export type GetSignalResponse = {
	message: string;
	success: boolean;
	data: Signals[];
	pagination: {
		total: number;
		offset: number;
		limit: number;
	};
};
export type Signals = {
	id: string;
	pair: string;
	type: SIGNAL_TYPE;
	entryPrice: number;
	takeProfit: number;
	stopLoss: number;
	status: SIGNAL_STAGE;
	currentPrice: number;
	profit: number;
	metrics: {
		rsi: number;
		macd: number;
		volume: number;
		volatility: string;
	};
	user: {
		name: string;
		image: string;
		badge: string;
		followers: number;
		consensus: number;
		successRate: string;
	};
	community: {
		votes: number;
		consensus: number;
	};
	description: string;
	userVote: string | null;
};

export type ORDER_TYPE = "MARKET" | "LIMIT" | "STOP_LIMIT" | "STOP_MARKET";

export type SIGNAL_TYPE = "LONG" | "SHORT";

export type SIGNAL_STAGE =
	| "PUBLIC"
	| "VALIDATOR"
	| "EXECUTABLE"
	| "COMPLETED"
	| "REJECTED";

export type VoteResponse = {
	success: false;
	message: string;
};

export type VoteSignalPayload = {
	userId: string;
	signalId: string;
	type: string;
};

export type UserVotePayload = {
	userId: string;
	signalId: string;
	type: "like" | "dislike";
};

export type AddUserVoteResponse = {
	success: boolean;
	message: string;
	data: ResponseVoteData;
};

export type ResponseVoteData = {
	signalId: string;
	userVote: string;
	totalVotes: number;
	positiveVotes: number;
	negativeVotes: number;
	positiveVotePercentage: number;
};

export type RiskLevel = {
	price: string;
	allocationType: "percentage" | "amount";
	allocationValue: string;
};
export type CreateSignalPayload = {
	coin: string;
	type: string;
	entryPrice: string;
	takeProfitTargets: RiskLevel[];
	stopLossTargets: RiskLevel[];
	description: string;
	timeframe: string;
	signalDuration: string;
	orderType: ORDER_TYPE;
	isPublic: boolean;
	startDate: string;
	endDate: string;
};


export type GetFilterStatus = {
	success:boolean;
	message:string;
	data:{
		active:number;
		trending:number;
		completedSignals:number;
		history:number;
		userSignals:number;
		totalSignals:number;
	}
}

export type GetFilterDataStatus = {
	success:boolean;
	message:string;
	data:{
		status:string;
		result:Signals[];
	};
	pagination: {
		total: number;
		offset: number;
		limit: number;
	};
}