import { useRef, useState } from "react";
import {
  Music2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ListMusic,
} from "lucide-react";
import { useAudioSettings } from "../context/useAudioSettings";
import "../styles/music-player.css";

function MusicPlayer() {
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const [position, setPosition] = useState(null);

  const playerRef = useRef(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  const {
    playlist,
    currentTrack,
    currentCover,
    isPlaying,
    toggleMusic,
    nextTrack,
    previousTrack,
    playTrack,
  } = useAudioSettings();

  const currentSong = playlist[currentTrack];

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;

    const rect = playerRef.current.getBoundingClientRect();

    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;

    const playerWidth = playerRef.current.offsetWidth;
    const playerHeight = playerRef.current.offsetHeight;

    const newX = event.clientX - dragOffset.current.x;
    const newY = event.clientY - dragOffset.current.y;

    setPosition({
      x: Math.max(0, Math.min(newX, window.innerWidth - playerWidth)),
      y: Math.max(0, Math.min(newY, window.innerHeight - playerHeight)),
    });
  };

  return (
    <div
      ref={playerRef}
      className="music-player"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      style={
        position
          ? {
              left: `${position.x}px`,
              top: `${position.y}px`,
              bottom: "auto",
            }
          : {}
      }
    >
      <div className="music-info">
        <div className="music-icon">
          {currentCover ? (
            <img src={currentCover} alt={`${currentSong.title} album cover`} />
          ) : (
            <Music2 size={18} />
          )}
        </div>

        <div className="music-details">
          <span className="music-title">{currentSong.title}</span>

          <span className="music-artist">{currentSong.artist}</span>
        </div>
      </div>

      <div className="music-actions">
        <button onClick={previousTrack} aria-label="Previous">
          <SkipBack size={16} />
        </button>

        <button
          className="play-button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={17} /> : <Play size={17} />}
        </button>

        <button onClick={nextTrack} aria-label="Next">
          <SkipForward size={16} />
        </button>

        <button
          onClick={() => setPlaylistOpen((previous) => !previous)}
          aria-label="Open playlist"
        >
          <ListMusic size={17} />
        </button>
      </div>

      {playlistOpen && (
        <div className="music-playlist">
          {playlist.map((song, index) => (
            <button
              key={song.id}
              className={currentTrack === index ? "selected" : ""}
              onClick={() => {
                playTrack(index);
                setPlaylistOpen(false);
              }}
            >
              <span>{song.title}</span>

              {currentTrack === index && (
                <span>{isPlaying ? "Playing" : "Selected"}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default MusicPlayer;
