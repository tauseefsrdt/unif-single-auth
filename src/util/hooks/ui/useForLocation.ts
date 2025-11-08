import { useLocation } from "react-router-dom";

const useForLocation = () => {
  const location = useLocation();
  const pathParts = location.pathname.split("/");
  const lastName = pathParts[pathParts.length - 1] || "";

  return {
    currentURL: location.pathname,
    lastName,
  };
};

export default useForLocation;
