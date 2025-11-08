import { message } from "antd";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiResponse } from "@/types/global";
import { Application, BusinessType, ClientData, ClientDetail } from "@/types/cient-type";
import { userAppAccessApiClient } from "..";

const CLIENT_RESOURCE = "/api/clients";

/* =========================================================================
   1️⃣  Get all business types for dropdown
   ======================================================================== */
export const useFetchBusinessTypes = () => {
  return useQuery<BusinessType[]>({
    queryKey: ["business_types"],
    queryFn: async () => userAppAccessApiClient.getRequest<BusinessType[]>(`${CLIENT_RESOURCE}/business-types`),
    staleTime: Infinity,
  });
};

/* =========================================================================
   2  Get all applications
   ======================================================================== */
export const useFetchAllApplications = () => {
  return useQuery<ApiResponse<Application[]>>({
    queryKey: ["all_applications"],
    queryFn: async () => userAppAccessApiClient.getRequest<ApiResponse<Application[]>>("/api/applications"),
    staleTime: Infinity,
  });
};

/* =========================================================================
   3  Create New Client
   ======================================================================== */
export const useCreateClient = () => {
  const qc = useQueryClient();
  //   const { setVisibility } = useUIStore();

  return useMutation({
    mutationFn: (payload: ClientData) => userAppAccessApiClient.createRequest<ClientData>(`${CLIENT_RESOURCE}`, payload),

    onMutate: async () => {
      message.open({
        type: "loading",
        content: "Creating client...",
        key: "createClient",
        duration: 0,
      });
    },

    onSuccess: (data: any) => {
      qc.invalidateQueries({ queryKey: ["all_clients"] }); // refresh client list

      message.open({
        type: "success",
        content: "Client created successfully.",
        key: "createClient",
      });

      //   setVisibility({
      //     isCreateClientFormOpen: false,
      //     isEditClientFormOpen: false,
      //   });
    },

    onError: (error: any) => {
      const errorMsg = error?.response?.data?.message || error?.message || "Error while creating client";
      message.open({
        type: "error",
        content: errorMsg,
        key: "createClient",
      });
    },
  });
};

/* =========================================================================
   4️⃣  Create Client App Access (Assign Applications to Client)
   ======================================================================== */
export const useCreateClientAppAccess = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: any) => userAppAccessApiClient.createRequest("/client-access", payload),

    onMutate: async () => {
      message.open({
        type: "loading",
        content: "Assigning applications...",
        key: "clientAppAccess",
        duration: 0,
      });
    },

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["client_app_access"] });

      message.open({
        type: "success",
        content: "Modules assigned successfully.",
        key: "clientAppAccess",
      });
    },

    onError: (error: any) => {
      const errorMsg = error?.response?.data?.message || error?.message || "Error while assigning modules";

      message.open({
        type: "error",
        content: errorMsg,
        key: "clientAppAccess",
      });
    },
  });
};

export const useGetClientDetailsById = (clientId: number) => {
  return useQuery<ClientDetail>({
    queryKey: ["client_details", clientId],
    queryFn: async () => userAppAccessApiClient.getRequest<ClientDetail>(`/api/clients/${clientId}`),
    enabled: !!clientId,
  });
};
