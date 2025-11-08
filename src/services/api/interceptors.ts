import { getAccessToken, redirectToLogin, setAuth } from "../../auth/auth-store";

import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import { config } from "../../config";

async function refreshAccessToken(refreshToken: string): Promise<string | null> {
  try {
    const authSvc = config.services.auth;
    const params = new URLSearchParams();
    params.append("grant_type", "refresh_token");
    params.append("refresh_token", refreshToken);

    const response = await axios.post(`http://${authSvc.host}:${authSvc.port}/oauth2/token`, params.toString(), {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Basic " + btoa(`${import.meta.env.VITE_AUTH_CLIENT_ID || "dev_unif"}:secret`),
      },
    });

    // const response = await axios.post(`http://${config.prod_server_ip}:${config.ports.auth}/oauth2/token`, params.toString(), {
    //   headers: {
    //     "Content-Type": "application/x-www-form-urlencoded",
    //     Authorization: "Basic " + btoa(`${import.meta.env.VITE_AUTH_CLIENT_ID || "alm114hpredemo"}:secret`),
    //   },
    // });

    const newToken = response.data.access_token as string;
    // persist & update global state
    getAccessToken(newToken);
    setAuth();
    return newToken;
  } catch (err: any) {
    // invalid/expired refresh → full logout + redirect
    console.log("err= ", err);
    if (err.response?.status === 400) {
      console.log("inside the 400");
      redirectToLogin();
    }
    return null;
  }
}

/** Attach auth header + refresh logic */
export function attachAuthInterceptor(instance: AxiosInstance) {
  // 1) add Bearer header if we have a token
  instance.interceptors.request.use((cfg) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      cfg.headers = cfg.headers || {};
      cfg.headers["Authorization"] = `Bearer ${token}`;
    }
    return cfg;
  });

  // 2) on 401, try refresh once; else redirect
  instance.interceptors.response.use(
    (res) => res,
    async (error: AxiosError & { config?: AxiosRequestConfig & { _retry?: boolean } }) => {
      const orig = error.config;
      if (error.response?.status === 401 && orig && !orig._retry) {
        orig._retry = true;

        const refreshToken = localStorage.getItem("refresh_token");
        console.log("refreshToken= ", refreshToken);
        if (!refreshToken) {
          // redirectToLogin();
          return Promise.reject(error);
        }

        const newToken = await refreshAccessToken(refreshToken);
        if (newToken && orig.headers) {
          orig.headers["Authorization"] = `Bearer ${newToken}`;
          return instance(orig);
        }
      }
      return Promise.reject(error);
    }
  );
}

/** Map service‐name → which interceptor to attach */
export const serviceInterceptors: Record<string, (inst: AxiosInstance) => void> = {
  auth: attachAuthInterceptor,
  user: attachAuthInterceptor,
  clientAccess: attachAuthInterceptor,
  enterprise: attachAuthInterceptor,
  corehr: attachAuthInterceptor,
};
