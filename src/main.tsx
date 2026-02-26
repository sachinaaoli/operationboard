import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { RequestProvider } from "./context/RequestContext";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <RequestProvider>
      <App />
    </RequestProvider>
  </React.StrictMode>
);