
export const AUTH_KEY = ["auth"] as const;

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}