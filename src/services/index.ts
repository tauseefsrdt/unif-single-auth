import { ApiClient } from "./api/api-client";

export const authApiClient = new ApiClient({ service: "auth" }); // 9004
export const userApiClient = new ApiClient({ service: "user" }); // 2077
export const userAppAccessApiClient = new ApiClient({ service: "clientAccess" }); // 6060
export const corehrApiClient = new ApiClient({ service: "corehr" }); // 6060

// Public client – no interceptor required
// export const publicApiClient = new ApiClinetNew({ service: "public" });

// Public APIs (no auth, no interceptor)
// Public client – NO auth, NO interceptors
// export const publicApiClient = new ApiClient({ service: "public" }); // 8002
