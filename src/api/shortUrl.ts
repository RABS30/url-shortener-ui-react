import type { AxiosResponse } from "axios";
import api from "../config/api";
import type { ApiResponse, CreateShortUrl } from "./types";

export const CreateShortUrlAPI = async (dataRequest: CreateShortUrl) : Promise<AxiosResponse<ApiResponse>> => {
    const response = await api.post("/api/urls", dataRequest)
    return response 
}