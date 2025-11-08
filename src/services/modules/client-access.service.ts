import { useQuery } from "@tanstack/react-query";
import { corehrApiClient, userAppAccessApiClient } from "@/services";
import { ApiResponse } from "@/types/global";
import { LiveStockData } from "@/types/liveStock";
// If not, you can use the raw array type directly

// Define TypeScript interfaces for the response
export interface AppDTO {
  appId: number;
  appName: string;
  appDescription: string;
  appIcon: string | null;
}

export interface ClientAccessData {
  clientAppAccessId: number | null;
  clientId: number;
  apps: AppDTO[]; // ✅ apps is an array
  userLimit: number;
  accessStartDate: string;
  accessEndDate: string;
}

// API resource constant
const CLIENT_ACCESS_RESOURCE = "client-access";
const LIVE_STOCKS_RESOURCE = "api/live";

export const useGetClientAccessByClientId = (clientId: string | number | null) => {
  return useQuery<ApiResponse<ClientAccessData[]>>({
    queryKey: ["client_access_by_client_id", clientId],
    queryFn: async () => userAppAccessApiClient.getRequestByParam<ApiResponse<ClientAccessData[]>>(CLIENT_ACCESS_RESOURCE, clientId),
    enabled: !!clientId,
  });
};

export const useGetLiveStocks = () => {

  return useQuery<LiveStockData[]>({
  queryKey: ["live_stocks"],
  queryFn: async () => corehrApiClient.getRequest<LiveStockData[]>(LIVE_STOCKS_RESOURCE),
  });
};

// export const useGetLiveStocks = () => {
//   return useQuery<LiveStockData[]>({
//     queryKey: ["live_stocks"],
//     queryFn: async () => {
//       const response = await fetch("http://10.8.20.33:9002/api/live");
//       if (!response.ok) {
//         throw new Error("Failed to fetch live stock data");
//       }
//       return response.json();
//     },
//     refetchInterval: 1000000, //
//   });
// };
