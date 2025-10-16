import {useInfiniteQuery, useQuery} from "@tanstack/react-query";
import {
	getFilterStatus,
	getPaginatedFilterStatusData,
} from "../apis/apiEndpoints";

const useFilterSignals = (userId: string, filter: string) => {
	const {
		data: filterStatus,
		isLoading: statusLoading,
		isError: statusError,
	} = useQuery({
		queryKey: ["Filters"],
		queryFn: () => getFilterStatus(),
		enabled: !!userId,
	});
	const {
		data: filterData,
		isLoading: filterDataLoading,
		isError: filterDataError,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery({
		queryKey: ["FilterData", filter],
		queryFn: ({pageParam = 0}) =>
			getPaginatedFilterStatusData(filter, pageParam),
		getNextPageParam: (lastPage, pages) => {
			return lastPage.data.result.length && lastPage.data.result.length >= 10
				? pages.length
				: undefined;
		},
		initialPageParam: 0,
		enabled: !!userId && !!filter,
	});
	const flatData = filterData?.pages.flatMap((page) => page.data.result) ?? [];
	const queryError = filterDataError || flatData.some((item) => item == null);
	return {
		filterStatus,
		statusLoading,
		statusError,
		filterData:flatData,
		filterDataLoading,
		filterDataError: queryError,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	};
};

export default useFilterSignals;
