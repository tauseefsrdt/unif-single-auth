import { config } from "../config";

export const url: string = `http://${config.services.auth.host}:${config.services.auth.port}/oauth2/authorize?client_id=${import.meta.env.VITE_AUTH_CLIENT_ID}&redirect_uri=http://${
  import.meta.env.VITE_SYSTEM_IP
}:${import.meta.env.VITE_SYTEM_PORT}/login/oauth2/code/unifdms&response_type=code&scope=openid`;
