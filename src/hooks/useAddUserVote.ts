import {useMutation, useQueryClient} from "@tanstack/react-query";
import {addUserVote} from "../apis/apiEndpoints";
import {AddUserVoteResponse, UserVotePayload} from "../types/signal";
import {updateOptimisticallyQueryCache} from "../utils/signal";
import { message } from "antd";

const useAddUserVote = () => {
	const queryClient = useQueryClient();
	const {
		mutateAsync: createUserVote,
		isPending: votePending,
		isError: voteError,
		data: voteData,
	} = useMutation({
		mutationFn: (payload: UserVotePayload) => addUserVote(payload),
		onSuccess: (data: AddUserVoteResponse) => {
            message.success(data.message)
			updateOptimisticallyQueryCache(data.data, queryClient);
		},
		onError: (error) => {
            message.error(error.message)
            queryClient.invalidateQueries({queryKey:["Dashboard"]})
		},
	});

	return {
		createUserVote,
		votePending,
		voteError,
		voteData,
	};
};

export default useAddUserVote;
