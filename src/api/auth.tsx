import type { AxiosResponse } from "axios";
import api from "../config/api";
import type { ApiResponse, UserCredentials } from "./types";

export const LoginAPI = async (dataRequest: UserCredentials) :Promise<AxiosResponse<ApiResponse>> => {
    const response = await api.post<ApiResponse>("/user/login", dataRequest)

    return response
}


export const RegisterAPI = async (dataRequest: UserCredentials) : Promise<AxiosResponse<ApiResponse>> => {
    const response = await api.post<ApiResponse>("/user/register", dataRequest)

    return response
}