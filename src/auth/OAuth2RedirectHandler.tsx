// import axios from "axios";
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { config } from "../config";
// import { getAccessToken, setAuth } from "./auth-store";


// const OAuth2RedirectHandler = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     console.log("inside effect...");
//     const urlParams = new URLSearchParams(window.location.search);
//     const code = urlParams.get("code");

//     if (code) {
//       const params = new URLSearchParams();
//       params.append("grant_type", "authorization_code");
//       params.append("code", code);
//       params.append("redirect_uri", `http://${import.meta.env.VITE_SYSTEM_IP}:${import.meta.env.VITE_SYTEM_PORT}/login/oauth2/code/unifdms`);
//       // change with your ip:port & client
//       axios
//         .post(`http://${config.services.auth.host}:${config.services.auth.port}/oauth2/token`, params, {
//           auth: {
//             username: import.meta.env.VITE_AUTH_CLIENT_ID,
//             password: "secret",
//           },
//         })
//         .then((response) => {
//           const token = response.data.access_token;
//           localStorage.setItem("access_token", response.data.access_token);
//           localStorage.setItem("refresh_token", response.data.refresh_token);

//           getAccessToken(token);
//           setAuth();
//           navigate("/");
//         })
//         .catch((error) => {
//           console.error(error.response ? error.response.data : error.message);
//         });
//     }
//   }, [navigate]);

//   return (
//     <div className="h-screen flex justify-center items-center">
//       <p>Loading...</p>
//     </div>
//   );
// };
// export default OAuth2RedirectHandler;


import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { config } from "../config";
import { getAccessToken, setAuth } from "./auth-store";

const OAuth2RedirectHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log("inside effect...");
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");

    if (code) {
      const params = new URLSearchParams();
      params.append("grant_type", "authorization_code");
      params.append("code", code);
      params.append("redirect_uri", `http://${import.meta.env.VITE_SYSTEM_IP}:${import.meta.env.VITE_SYTEM_PORT}/login/oauth2/code/unifdms`);
      // change with your ip:port & client
      axios
        .post(`http://${config.services.auth.host}:${config.services.auth.port}/oauth2/token`, params, {
          auth: {
            username: import.meta.env.VITE_AUTH_CLIENT_ID,
            password: "secret",
          },
        })
        .then((response) => {
          const token = response.data.access_token;
          localStorage.setItem("access_token", response.data.access_token);
          localStorage.setItem("refresh_token", response.data.refresh_token);

          getAccessToken(token);
          setAuth();
          navigate("/");
        })
        .catch((error) => {
          console.error(error.response ? error.response.data : error.message);
        });
    }
  }, [navigate]);

  return (
    <div className="h-screen flex justify-center items-center">
      <p>Loading...</p>
    </div>
  );
};
export default OAuth2RedirectHandler;
