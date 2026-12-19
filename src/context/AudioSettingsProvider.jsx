import { useEffect, useRef, useState } from "react";
import { parseBlob } from "music-metadata";

import { AudioSettingsContext } from "./AudioSettingsContext.jsx";

import coldplaySong from "../assets/audio/Coldplay_ASkyFullOfStars.mp3";
import taylorSong from "../assets/audio/NewYear’sDay.mp3";
import beachHouseSong from "../assets/audio/NewYear_BeachHouse.mp3";

const playlist = [
  {
    id: 1,
    title: "A Sky Full of Stars",
    artist: "Coldplay",
    src: coldplaySong,
  },
  {
    id: 2,
    title: "New Year's Day",
    artist: "Taylor Swift",
    src: taylorSong,
  },
  {
    id: 3,
    title: "New Year",
    artist: "Beach House",
    src: beachHouseSong,
  },
];

export function AudioSettingsProvider({ children }) {
  const audioRef = useRef(null);

  const [currentTrack, setCurrentTrack] = useState(0);
  const [currentCover, setCurrentCover] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const [effectsOn, setEffectsOn] = useState(true);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    let coverUrl = null;

    const loadAlbumCover = async () => {
      setCurrentCover(null);

      try {
        const response = await fetch(playlist[currentTrack].src);

        if (!response.ok) {
          throw new Error("Could not load audio file.");
        }

        const audioBlob = await response.blob();
        const metadata = await parseBlob(audioBlob);

        if (isCancelled) return;

        const picture = metadata.common.picture?.[0];

        if (!picture) {
          console.warn("No embedded album artwork found.");
          return;
        }

        const imageBlob = new Blob([picture.data], {
          type: picture.format,
        });

        coverUrl = URL.createObjectURL(imageBlob);
        setCurrentCover(coverUrl);
      } catch (error) {
        if (!isCancelled) {
          console.error("Album artwork extraction failed:", error);
        }
      }
    };

    loadAlbumCover();

    return () => {
      isCancelled = true;

      if (coverUrl) {
        URL.revokeObjectURL(coverUrl);
      }
    };
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.src = playlist[currentTrack].src;
    audio.load();
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Music playback failed:", error);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.muted = muted;
  }, [muted]);

  const toggleMusic = () => {
    setIsPlaying((previous) => !previous);
  };

  const playTrack = (index) => {
    if (index < 0 || index >= playlist.length) return;

    setCurrentTrack(index);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    setCurrentTrack((previous) => (previous + 1) % playlist.length);
    setIsPlaying(true);
  };

  const previousTrack = () => {
    setCurrentTrack(
      (previous) => (previous - 1 + playlist.length) % playlist.length,
    );
    setIsPlaying(true);
  };

  const setMusicOn = (value) => {
    setIsPlaying((previous) =>
      typeof value === "function" ? value(previous) : value,
    );
  };

  const value = {
    playlist,
    currentTrack,
    currentCover,
    isPlaying,

    musicOn: isPlaying,
    setMusicOn,

    toggleMusic,
    playTrack,
    nextTrack,
    previousTrack,

    effectsOn,
    setEffectsOn,

    muted,
    setMuted,
  };

  return (
    <AudioSettingsContext.Provider value={value}>
      {children}

      <audio ref={audioRef} preload="metadata" onEnded={nextTrack} />
    </AudioSettingsContext.Provider>
  );
}
