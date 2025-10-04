import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "../contexts/AuthContext";
import { ItemsProvider } from "../contexts/ItemsContext";
import { NotificationsProvider } from "../contexts/NotificationsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ItemsProvider>
        <NotificationsProvider>
          <App />
        </NotificationsProvider>
      </ItemsProvider>
    </AuthProvider>
  </StrictMode>
);
