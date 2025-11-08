
import RootLayout from "../../pages/RootLayout";
import { createBrowserRouter } from "react-router-dom";
import OAuth2RedirectHandler from "../../auth/OAuth2RedirectHandler";
import HomePage from "../../pages/HomePage";
import BusinessOnboardingPage from "@/pages/BusinessOnboardingPage";


const routes = createBrowserRouter([
  {
    path: "/login/oauth2/code/unifdms",
    element: <OAuth2RedirectHandler />,
  },

  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        index: true,
      },
      {
        path: "/business-onboarding",
        element: <BusinessOnboardingPage />,
      },
    ],
  },
]);

export default routes;
