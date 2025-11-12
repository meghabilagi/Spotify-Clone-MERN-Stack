import { useContext } from "react";
import Display from "./components/Display";
import Player from "./components/Player";
import Sidebar from "./components/Sidebar";
import { PlayerContext } from "./context/PlayerContext";

const App = () => {
  const { audioRef, track, songsData } = useContext(PlayerContext);

  return (
    <div className="h-screen bg-black flex flex-col">
      {songsData.length !== 0 ? (
        <>
          <div className="flex flex-grow overflow-hidden">
            <Sidebar />
            <Display />
          </div>
          <Player />
        </>
      ) : (
        <div className="flex items-center justify-center text-white text-lg h-full">
          Loading songs...
        </div>
      )}
      <audio ref={audioRef} src={track ? track.file : ""} preload="none"></audio>
    </div>
  );
};

export default App;
