export interface ServiceConfig {
  host: string;
  port: string;
}

export interface AppConfig {
  services: Record<string, ServiceConfig>;
}

export const config: AppConfig = {
  services: {
    auth: {
      host: import.meta.env.VITE_AUTH_SERVER_IP || "10.8.20.33",
      port: import.meta.env.VITE_AUTH_PORT || "8002",
    },
    user: {
      host: import.meta.env.VITE_AUTH_SERVER_IP || "10.8.20.33",
      port: import.meta.env.VITE_USERS_PORT || "8002",
    },
    clientAccess: {
      host: import.meta.env.VITE_AUTH_SERVER_IP || "10.8.20.33",
      port: import.meta.env.VITE_CLENT_APP_ACCESS_PORT || "6060",
    },
    corehr: {
      host: import.meta.env.VITE_OTHER_SERVER_IP || "10.8.20.33",
      port: import.meta.env.VITE_CORE_HR_PORT || "9002",
    },

    // enterprise: {
    //   host: import.meta.env.VITE_OTHER_SERVER_IP || "10.8.20.33",
    //   port: import.meta.env.VITE_ENTERPRISE_PORT || "9002",
    // },
  },
};
