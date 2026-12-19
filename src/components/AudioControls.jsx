import { Music2, AudioLines, Volume2, VolumeX } from "lucide-react";
import { useAudioSettings } from "../context/useAudioSettings";

function AudioControls() {
  const { musicOn, setMusicOn, effectsOn, setEffectsOn, muted, setMuted } =
    useAudioSettings();

  return (
    <div className="audio-controls">
      <button
        className={`audio-btn ${musicOn ? "active" : ""}`}
        onClick={() => setMusicOn((previous) => !previous)}
        aria-label="Toggle music"
        title="Music"
        aria-pressed={musicOn}
      >
        <Music2 size={19} />
      </button>

      <button
        className={`audio-btn ${effectsOn ? "active" : ""}`}
        onClick={() => setEffectsOn((previous) => !previous)}
        aria-label="Toggle sound effects"
        title="Sound Effects"
        aria-pressed={effectsOn}
      >
        <AudioLines size={19} />
      </button>

      <button
        className={`audio-btn ${muted ? "muted" : "active"}`}
        onClick={() => setMuted((previous) => !previous)}
        aria-label="Toggle master sound"
        title="Master Sound"
        aria-pressed={muted}
      >
        {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
      </button>
    </div>
  );
}

export default AudioControls;
