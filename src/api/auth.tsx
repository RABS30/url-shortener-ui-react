import type { AxiosResponse } from "axios";
import api from "../config/api";
import type { ApiResponse, UserCredentials, UserDetails } from "./types";

export const LoginAPI = async (dataRequest: UserCredentials) :Promise<AxiosResponse<ApiResponse<UserDetails>>> => {
    const response = await api.post<ApiResponse<UserDetails>>("/user/login", dataRequest)

    return response
}


export const RegisterAPI = async (dataRequest: UserCredentials) : Promise<AxiosResponse<ApiResponse>> => {
    const response = await api.post<ApiResponse>("/user/register", dataRequest)

    return response
}

export default async function LogoutAPI() {
        const response = await api.get<ApiResponse>("/user/logout");
        return response;
}


