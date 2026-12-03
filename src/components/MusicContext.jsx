import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import songFile1 from "../assets/juicy-lantas.mp3";
import songFile2 from "../assets/juicy-tampar.mp3";

const PLAYLIST = [
  {
    title: "Lantas",
    artist: "Juicy Luicy",
    src: songFile1,
    color: "#3b82f6",
    coverGradient: "from-blue-500 via-indigo-700 to-black",
    lyrics: [
      "Lantas kemana perginya?",
      "Kau yang dulu pernah ada...",
      "Lantas mengapa masih berharap kepadanya?",
      "Padahal kita hanya bisa berekspektasi...",
    ],
  },
  {
    title: "Tampar",
    artist: "Juicy Luicy",
    src: songFile2,
    color: "#10b981",
    coverGradient: "from-green-500 via-emerald-700 to-black",
    lyrics: [
      "Tampias hujan yang turun...",
      "Mengingatkan padamu...",
      "Tentang rasa yang pernah ada...",
      "Kini hanya menyisakan kenangan...",
    ],
  },
];

const MusicContext = createContext();

export const useMusic = () => useContext(MusicContext);

export const MusicProvider = ({ children }) => {
  /* ================= STATE ================= */
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLiked, setIsLiked] = useState(false);
  const [shuffle, setShuffle] = useState(false);

  const audioRef = useRef(null);
  const current = PLAYLIST[index];

  // Buat objek Audio sekali saja tanpa mengisi src di awal (hemat 3,21 MB saat initial load)
  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "none";
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  /* ================= AUDIO LOGIC ================= */
  // Muat src & jalankan play/pause hanya setelah pengguna berinteraksi
  useEffect(() => {
    const audio = getAudio();
    if (!isPlaying && !audio.src) return;

    const resolvedSrc = new URL(current.src, window.location.origin).href;
    if (audio.src !== resolvedSrc) {
      audio.src = current.src;
      setProgress(0);
    }

    if (isPlaying) {
      audio.play().catch((e) => {
        console.warn("Playback diblokir browser:", e);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [current.src, isPlaying, getAudio]);

  // Sinkronisasi volume
  useEffect(() => {
    const audio = getAudio();
    audio.volume = volume;
  }, [volume, getAudio]);

  // Progress bar & auto-next saat lagu selesai
  useEffect(() => {
    const audio = getAudio();

    const update = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIndex((prev) => {
        if (shuffle && PLAYLIST.length > 1) {
          let nextIdx;
          do {
            nextIdx = Math.floor(Math.random() * PLAYLIST.length);
          } while (nextIdx === prev);
          return nextIdx;
        }
        return (prev + 1) % PLAYLIST.length;
      });
      setIsPlaying(true);
    };

    audio.addEventListener("timeupdate", update);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [shuffle, getAudio]);

  // Hentikan audio saat provider unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  /* ================= CONTROLS ================= */
  const togglePlay = () => setIsPlaying((prev) => !prev);

  const nextSong = () => {
    setIndex((prev) => {
      if (shuffle && PLAYLIST.length > 1) {
        let nextIdx;
        do {
          nextIdx = Math.floor(Math.random() * PLAYLIST.length);
        } while (nextIdx === prev);
        return nextIdx;
      }
      return (prev + 1) % PLAYLIST.length;
    });
    setIsPlaying(true);
  };

  const prevSong = () => {
    setIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const seek = (val) => {
    const audio = getAudio();
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = (val / 100) * audio.duration;
    setProgress(val);
  };

  const value = {
    current,
    isPlaying,
    progress,
    volume,
    isLiked,
    shuffle,
    togglePlay,
    nextSong,
    prevSong,
    seek,
    setVolume,
    setIsLiked,
    setShuffle,
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
};