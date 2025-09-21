import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RouterProvider } from "react-router-dom";
import routerProvider from "./routes/routes.tsx";
import { Provider } from "react-redux";
import Store from "./redux/store/store.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
   <Provider store={Store}>
    <RouterProvider router={routerProvider} />
    <App />

   </Provider>
  </StrictMode>
);
