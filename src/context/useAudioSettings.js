import { useContext } from "react";
import { AudioSettingsContext } from "./AudioSettingsContext.jsx";

export function useAudioSettings() {
  const context = useContext(AudioSettingsContext);

  if (!context) {
    throw new Error(
      "useAudioSettings must be used inside AudioSettingsProvider",
    );
  }

  return context;
}
