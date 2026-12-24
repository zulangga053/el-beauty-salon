import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { runBookingValidationSelfCheck } from "./utils/bookingValidation";

// ponytail: dev-only self-check; replace with real test runner once suite grows.
if (import.meta.env.DEV) runBookingValidationSelfCheck();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
