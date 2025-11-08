import { queryClient } from "../queryClient";
import { AUTH_KEY, AuthState } from "../types/auth";

export const getInitialAuthState = (): AuthState => ({
  accessToken: localStorage.getItem("access_token"),
  refreshToken: localStorage.getItem("refresh_token"),
  isAuthenticated: !!localStorage.getItem("access_token"),
});

export const setAuth = () => {
  const state = getInitialAuthState();
  queryClient.setQueryData<AuthState>(AUTH_KEY, state);
};

export const resetAuth = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  queryClient.setQueryData<AuthState>(AUTH_KEY, {
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  });
};

export const redirectToLogin = () => {
  console.log("insde the redirect fun");
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  queryClient.setQueryData<AuthState>(AUTH_KEY, {
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
  });
};

export const getAccessToken = (token: string) => {
  localStorage.setItem("access_token", token);

  const prev = queryClient.getQueryData<AuthState>(AUTH_KEY) || getInitialAuthState();
  queryClient.setQueryData<AuthState>(AUTH_KEY, {
    ...prev,
    accessToken: token,
    isAuthenticated: true,
  });
};
