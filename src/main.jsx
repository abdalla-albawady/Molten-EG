
import React from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { I18nProvider } from "./i18n.jsx";
import App from "./App.jsx";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
      <Analytics />
    </I18nProvider>
  </React.StrictMode>
);
