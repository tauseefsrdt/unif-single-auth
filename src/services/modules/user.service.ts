import { message } from "antd";
import { useMutation, useQuery, useQueryClient, UseQueryOptions } from "@tanstack/react-query";
import { AUTH_KEY } from "../../types/auth";
import { getInitialAuthState } from "../../auth/auth-store";
import { authApiClient, userApiClient } from "..";
import { LogoutPayload, responseType } from "../../types/user-type";
import { ApiResponse } from "@/types/global";

const RESOURCE_NAME_USER = "/userManagement";

export const getInitialUserDetails = (): responseType => ({
  userName: "",
  fullName: "",
  email: "",
  countryCode: "",
  phone: "",
  userType: "",
  departmentId: 0,
  departmentName: "",
  authority: [],
});
export function useAuth() {
  return useQuery({
    queryKey: AUTH_KEY,
    queryFn: async () => getInitialAuthState(),
    staleTime: Infinity,
    initialData: getInitialAuthState,
  });
}

// export function useUserDetails(token: string | null) {
//   const options = {
//     queryKey: ["userDetails"],
//     queryFn: async () => {
//       return userApiClient.createRequest<ApiResponse<responseType>>("userManagement/getUserDetails", { jwtToken: token });
//     },
//     enabled: !!token,
//     placeholderData: getInitialUserDetails,
//     onSuccess: (data: ApiResponse<responseType>) => {
//       localStorage.setItem("role_email", data.email);
//     },
//     onError: (error: Error) => {
//       console.error("Failed to load user details", error);
//     },
//   } as UseQueryOptions<ApiResponse<responseType>, Error, ApiResponse<responseType>, ["userDetails"]>;

//   return useQuery(options);
// }

export function useUserDetails(token: string | null) {
  return useQuery<responseType, Error>({
    queryKey: ["userDetails"],
    enabled: !!token,
    placeholderData: getInitialUserDetails,

    queryFn: async () => {
      const res = await userApiClient.createRequest<ApiResponse<responseType>>("userManagement/getUserDetails", { jwtToken: token });
      return res.data;
    },

    meta: {
      onSuccess: (data: responseType) => {
        localStorage.setItem("role_email", data.email);
      },
      onError: (error: Error) => {
        console.error("Failed to load user details", error);
      },
    },
  });
}

// export function useUserDetails(token: string | null) {
//   return useQuery<responseType, Error>({
//     queryKey: ["userDetails"],
//     enabled: !!token,
//     placeholderData: getInitialUserDetails,

//     queryFn: async () => {
//       const res = await userApiClient.createRequest<ApiResponse<responseType>>("userManagement/getUserDetails", { jwtToken: token });

//       return res.data;
//     },

//     onSuccess: (data: any) => {
//       //  data is of type responseType
//       localStorage.setItem("role_email", data.email);
//     },

//     onError: (error: any) => {
//       console.error("Failed to load user details", error);
//     },
//   });
// }

export const useUserLogoutAfter = () => {
  const qc = useQueryClient();
  return useMutation<void, unknown, LogoutPayload>({
    mutationKey: ["userLogout"],
    mutationFn: async ({ userName }) => {
      // Only perform GET request to logout
      await authApiClient.getRequestByParam("logout", userName);
    },
    onSuccess: (_data, { navigateFunction }) => {
      //  Cleanup only after successful logout
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      qc.clear();
      //  Redirect to login
      navigateFunction && navigateFunction();
    },
    onError: (error) => {
      console.error("Logout failed:", error);
    },
  });
};

export const useLogoutuserBefore = () => {
  return useMutation<void, unknown, LogoutPayload>({
    mutationKey: ["userLogoutBefore"],
    mutationFn: async ({ userName }) => {
      // Only perform GET request to logout
      await authApiClient.getRequestByParam("logout", userName);
    },
  });
};




