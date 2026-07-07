import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {AuthProvider } from "./config-service/AuthProvider.jsx"
import "@fontsource/google-sans";
import "./styles/common.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
