// import { FC, useEffect } from "react";
// import { Outlet } from "react-router-dom";
// import HomeSkelton from "../util/elements/ui/HomeSkelton";
// import Header from "../components/Header";
// import { useAuth, useUserDetails } from "../services/modules/user.service";
// import useForLocation from "../util/hooks/ui/useForLocation";
// import useGlobalValueStore from "../util/hooks/ui/useGlobalValueStore";
// import { url } from "../auth/general-data";
// import Footer from "@/components/Footer";
// import TickerBanner from "@/components/home/TickerBanner";

// const RootLayout: FC = () => {
//   const { data: auth } = useAuth();
//   const { currentURL } = useForLocation();
//   const { setGlobalValues, loggedInPersonNumber } = useGlobalValueStore();

//   const accessToken = auth?.accessToken;
//   const isAuthenticated = auth?.isAuthenticated ?? false;

//   const { data: userDetails, isFetching: userFetching, isSuccess: userSuccess } = useUserDetails(accessToken);
//   console.log("userDetails", userDetails);
//   //  Fetch access mode every time currentURL or userName changes
//   // const { data: accessModeData, isSuccess: accessModeSuccess }: any = useGetAccessMode({
//   //   handle: currentURL,
//   //   userName: loggedInPersonNumber,
//   // });
//   // const accessMode = accessModeData?.data?.[0]?.accessMode ?? null;

//   useEffect(() => {
//     if (!isAuthenticated) {
//       window.location.replace(url); // Redirect to login
//     }

//     if (userSuccess && userDetails?.userName) {
//       setGlobalValues({
//         loggedInPersonNumber: userDetails?.userName,
//         loggedInUserDetails: userDetails,
//       });
//     }

//     // if (accessModeSuccess && accessModeData) {
//     //   setGlobalValues({ accessMode: accessMode });
//     // }
//   }, [isAuthenticated, currentURL, userSuccess, userDetails]);

//   const isReady = isAuthenticated && userSuccess && !!loggedInPersonNumber && !userFetching;

//   return (
//     <>
//       {!isReady ? (
//         // <CenteredLoader text="Preparing data for you..." spinning />
//         <div className="w-full flex justify-center items-center h-screen">
//           <HomeSkelton cols={2} rows={3} />
//         </div>
//       ) : (
//         <>
//           <main className="">
//             <Outlet />
//           </main>
//           <Footer />
//         </>
//       )}
//     </>


//   );
// };

// export default RootLayout;


import { FC, useEffect } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Footer from "@/components/Footer";
import TickerBanner from "@/components/home/TickerBanner";
import HomeSkelton from "../util/elements/ui/HomeSkelton";

import { useAuth, useUserDetails } from "../services/modules/user.service";
import useForLocation from "../util/hooks/ui/useForLocation";
import useGlobalValueStore from "../util/hooks/ui/useGlobalValueStore";
import { url } from "../auth/general-data";

const RootLayout: FC = () => {
  const { data: auth } = useAuth();
  const { currentURL } = useForLocation();
  const { setGlobalValues, loggedInPersonNumber } = useGlobalValueStore();

  const accessToken = auth?.accessToken;
  const isAuthenticated = !!auth?.isAuthenticated;

  const {
    data: userDetails,
    isFetching: userFetching,
    isSuccess: userSuccess,
  } = useUserDetails(accessToken);

  // 🔄 Sync global state when authentication or user details change
  useEffect(() => {
    if (!isAuthenticated) {
      window.location.replace(url); // redirect to login if not authenticated
      return;
    }

    if (userSuccess && userDetails?.userName) {
      setGlobalValues({
        loggedInPersonNumber: userDetails.userName,
        loggedInUserDetails: userDetails,
      });
    }
  }, [isAuthenticated, userSuccess, userDetails, setGlobalValues]);

  // ✅ Determine readiness to show main app
  const isReady =
    isAuthenticated && userSuccess && !!loggedInPersonNumber && !userFetching;

  return (
    <>
      {!isReady ? (
        // ⏳ Loading skeleton until data is ready
        <div className="flex justify-center items-center h-screen w-full">
          <HomeSkelton cols={2} rows={3} />
        </div>
      ) : (
        <>
          {/* Optional header or banner could go here */}
          {/* <Header /> */}
          {/* <TickerBanner /> */}

          <main>
            <Outlet />
          </main>

          <Footer />
        </>
      )}
    </>
  );
};

export default RootLayout;

