import {
	AddUserVoteResponse,
	CreateSignalPayload,
	CreateSignalResponse,
	GetFilterDataStatus,
	GetFilterStatus,
	GetSignalResponse,
	UserVotePayload,
} from "../types/signal";
import API from "./axios-interceptors";

type RegisterBody = {
	email: string;
	password: string;
	username: string;
	user_type: string; // or use a union type like: 'user' | 'admin' | 'company'
};

export const login = async (body: {email: string; password: string}) => {
	const response = API.post(`/api/login`, body);
	return response;
};
export const register = async (body: RegisterBody) => {
	const response = API.post(`/api/signup`, body);
	return response;
};

export const googleLogin = async (body: {token: string}) => {
	const response = API.post(`/api/google`, body);
	return response;
};
export const createSignal = async (body: CreateSignalPayload) => {
	const response = API.post(`/api/signal`, body);
	return (await response).data as CreateSignalResponse;
};
export const getSignals = async (pageParam: number) => {
	const limit = 10;
	const offset = pageParam * limit;
	const response = API.post(
		`/api/signal/fetch_dashboard_signals?offset=${offset}&limit=${limit}`
	);
	return (await response).data as GetSignalResponse;
};

export const addUserVote = async (payload: UserVotePayload) => {
	const endPoint = `/api/signal/add_user_vote`;
	const response = API.post(endPoint, payload);
	return (await response).data as AddUserVoteResponse;
};

export const getFilterStatus = async () => {
	const endPoint = `/api/signal/fetch_filter_status`;
	const response = API.get(endPoint);
	return (await response).data as GetFilterStatus;
};

export const getPaginatedFilterStatusData = async (
	filter: string,
	pageParam: number
) => {
	const limit = 10;
	const offset = pageParam * limit;
	const endPoint = `/api/signal/fetch_paginated_status_signal?filter=${filter}&offset=${offset}&limit=${limit}`;
	const response = API.get(endPoint);
  return (await response).data as GetFilterDataStatus
};
