import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "@/contexts/AuthContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="244442118665-fscod8c1otdfvf91u8rb5rgng4d6fk97.apps.googleusercontent.com">
      
      {/* ✅ FIX IS HERE */}
      <AuthProvider>
        <App />
      </AuthProvider>

    </GoogleOAuthProvider>
  </StrictMode>
);