import "./index.css";
import App from "./App.tsx";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "./queryClient.ts";
import "@ant-design/v5-patch-for-react-19";
// import "antd/dist/reset.css";


createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <App />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);

// createRoot(document.getElementById("root")!).render(<App />);
