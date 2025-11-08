import { RouterProvider } from "react-router-dom";
import routes from "./util/routes/AllRoutes";

function App() {
  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
