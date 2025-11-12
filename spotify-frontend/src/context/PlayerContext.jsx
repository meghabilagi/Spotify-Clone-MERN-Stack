import { createContext, useEffect, useRef, useState } from "react";
import axios from "axios";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const url = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

  const audioRef = useRef();
  const seekBar = useRef();
  const seekBg = useRef();

  const [songsData, setSongsData] = useState([]);
  const [albumsData, setAlbumsData] = useState([]);
  const [track, setTrack] = useState(null);
  const [playStatus, setPlayStatus] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [originalSongsData, setOriginalSongsData] = useState([]);
  const [isShuffle, setIsShuffle] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  // Handle Volume
  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  };

  const toggleMute = () => {
    if (!isMuted) {
      audioRef.current.volume = 0;
      setVolume(0);
    } else {
      audioRef.current.volume = 0.5;
      setVolume(0.5);
    }
    setIsMuted(!isMuted);
  };

  // Update Seek Bar
  useEffect(() => {
    if (audioRef.current) {
      const updateTime = () => {
        if (!audioRef.current.duration) return;
        seekBar.current.style.width =
          Math.floor((audioRef.current.currentTime / audioRef.current.duration) * 100) + "%";
        setTime({
          currentTime: {
            second: Math.floor(audioRef.current.currentTime % 60),
            minute: Math.floor(audioRef.current.currentTime / 60),
          },
          totalTime: {
            second: Math.floor(audioRef.current.duration % 60),
            minute: Math.floor(audioRef.current.duration / 60),
          },
        });
      };
      audioRef.current.addEventListener("timeupdate", updateTime);
      return () => audioRef.current.removeEventListener("timeupdate", updateTime);
    }
  }, []);

  // Player Controls
  const play = () => {
    if (track) {
      audioRef.current.play();
      setPlayStatus(true);
    }
  };

  const pause = () => {
    audioRef.current.pause();
    setPlayStatus(false);
  };

  const toggleLoop = () => setIsLooping(!isLooping);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = isLooping;
    }
  }, [isLooping]);

  const toggleShuffle = () => setIsShuffle(!isShuffle);

  const shuffleSongs = () => {
    const shuffled = [...songsData];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSongsData(shuffled);
  };

  useEffect(() => {
    if (isShuffle) shuffleSongs();
    else setSongsData(originalSongsData);
  }, [isShuffle, originalSongsData]);

  // Song Navigation
  const playWithId = async (id) => {
    const song = songsData.find((s) => s._id === id);
    if (song) {
      setTrack(song);
      setTimeout(() => {
        audioRef.current.play();
        setPlayStatus(true);
      }, 100);
    }
  };

  const previousSong = () => {
    const index = songsData.findIndex((item) => item._id === track._id);
    if (index > 0) setTrack(songsData[index - 1]);
  };

  const nextSong = () => {
    const index = songsData.findIndex((item) => item._id === track._id);
    if (index < songsData.length - 1) setTrack(songsData[index + 1]);
  };

  const seekSong = (e) => {
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration;
  };

  // Fetch songs and albums from backend
  const getSongsData = async () => {
    try {
      const response = await axios.get(`${url}/api/song/list`);
      if (response.data.success) {
        setSongsData(response.data.songs);
        setOriginalSongsData(response.data.songs);
        setTrack(response.data.songs[0] || null);
      }
    } catch (error) {
      console.error("Error fetching songs:", error);
    }
  };

  const getAlbumsData = async () => {
    try {
      const response = await axios.get(`${url}/api/album/list`);
      if (response.data.success) {
        setAlbumsData(response.data.albums);
      }
    } catch (error) {
      console.error("Error fetching albums:", error);
    }
  };

  useEffect(() => {
    getAlbumsData();
    getSongsData();
  }, []);

  const contextValue = {
    audioRef,
    seekBar,
    seekBg,
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    play,
    pause,
    playWithId,
    previousSong,
    nextSong,
    seekSong,
    songsData,
    albumsData,
    isLooping,
    toggleLoop,
    isShuffle,
    toggleShuffle,
    volume,
    handleVolumeChange,
    isMuted,
    toggleMute,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
