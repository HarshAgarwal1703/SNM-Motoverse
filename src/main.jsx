
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import "./ThemeOverrides.css";
import App from "./App.jsx";

import { ThemeProvider } from "./ThemeContext.jsx";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
