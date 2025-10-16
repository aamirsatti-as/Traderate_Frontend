import {QueryClient} from "@tanstack/react-query";
import {GetSignalResponse, ResponseVoteData, Signals} from "../types/signal";

type QueryData = {
	pageParams: string[];
	pages: GetSignalResponse[];
};

export const updateOptimisticallyQueryCache = (
	payload: ResponseVoteData,
	queryClient: QueryClient
) => {
	const signalsListKey = ["Dashboard"];
	const oldData = queryClient.getQueryData<QueryData>(signalsListKey);

	if (!oldData) return;

	const pageLimit = oldData.pages[0]?.pagination?.limit || 10;

	const allSignals = oldData.pages
		.flatMap((page) => page.data)
		.filter((signal) => signal.id !== payload.signalId);

	const rebuiltPages = [];
	let offset = 0;

	for (let i = 0; i < oldData.pages.length; i++) {
		const pageMeta = oldData.pages[i];
		const slice = allSignals.slice(offset, offset + pageLimit);

		rebuiltPages.push({
			...pageMeta,
			data: slice,
			pagination: {
				...pageMeta.pagination,
				offset,
				total: allSignals.length,
				limit: pageLimit,
			},
		});

		offset += pageLimit;
	}

	queryClient.setQueryData<QueryData>(signalsListKey, {
		...oldData,
		pages: rebuiltPages,
	});
};

export const addSignalInCache = (signal: Signals, queryClient: QueryClient) => {
	const signalsListKey = ["Dashboard"];
	const oldData = queryClient.getQueryData<QueryData>(signalsListKey);

	if (!oldData) return;

	const pageLimit = oldData.pages[0]?.pagination?.limit || 10;

	const allSignals = oldData.pages.flatMap((page) => page.data);

	const updatedSignals = [signal, ...allSignals];

	const rebuiltPages = [];
	let offset = 0;

	for (let i = 0; offset < updatedSignals.length; i++) {
		const pageSlice = updatedSignals.slice(offset, offset + pageLimit);
		const existingPage = oldData.pages[i];

		rebuiltPages.push({
			...existingPage,
			data: pageSlice,
			pagination: {
				...existingPage?.pagination,
				offset,
				total: updatedSignals.length,
				limit: pageLimit,
			},
		});

		offset += pageLimit;
	}

	queryClient.setQueryData<QueryData>(signalsListKey, {
		...oldData,
		pages: rebuiltPages,
	});
};

