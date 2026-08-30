import type { AxiosResponse } from "axios";
import api from "../config/api";
import type { AnalyticsData, ApiResponse, CreateShortUrl, Stats } from "./types";

export const CreateShortUrlAPI = async (dataRequest: CreateShortUrl) : Promise<AxiosResponse<ApiResponse>> => {
    const response = await api.post("/api/urls", dataRequest)
    return response 
}


export const DashboardStatsAPI = async () : Promise<AxiosResponse<ApiResponse<Stats>>> => {
    const response = await api.get("/dashboard/stats")
    return response 
} 

export const ShortUrlAnalyticsAPI = async (shortCode: string): Promise<AxiosResponse<ApiResponse<AnalyticsData>>> => {
  const response = await api.get(`/api/urls/${shortCode}/detail`);
  return response;
};

export const DeleteShortUrlAPI = async (shortCodeId: number): Promise<AxiosResponse<ApiResponse>> => {
  const response = await api.delete(`/api/urls/${shortCodeId}`);
  return response;
};