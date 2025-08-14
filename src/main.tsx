import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://aa92661cb3cd152f979cbdfdea5fabe5@o4509362848268288.ingest.us.sentry.io/4509837160218624",
  sendDefaultPii: true, // Captura datos de IP, usuario, etc.
});

const container = document.getElementById("root");

if (!container) {
  throw new Error("No se encontró el elemento root");
}

const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
