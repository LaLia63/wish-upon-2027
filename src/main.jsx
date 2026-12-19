import App from "./App.jsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AudioSettingsProvider } from "./context/AudioSettingsProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/wish-upon-2027">
      <AudioSettingsProvider>
        <App />
      </AudioSettingsProvider>
    </BrowserRouter>
  </StrictMode>,
);
