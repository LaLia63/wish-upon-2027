import App from "./App.jsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AudioSettingsProvider } from "./context/AudioSettingsProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AudioSettingsProvider>
        <App />
      </AudioSettingsProvider>
    </BrowserRouter>
  </StrictMode>,
);
