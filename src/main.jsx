import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-center"
      gutter={12}
      toastOptions={{
        duration: 3500,
        style: {
          background: "rgba(0, 0, 0)",
          color: "#F9FAFB",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "14px",
          padding: "14px 18px",
          fontWeight: 500,
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        },
        success: {
          iconTheme: {
            primary: "#22c55e",
            secondary: "#111827",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444",
            secondary: "#111827",
          },
        },
      }}
    />
  </React.StrictMode>
);
