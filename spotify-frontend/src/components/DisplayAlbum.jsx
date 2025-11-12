import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { assets } from "../assets/frontend-assets/assets";
import { PlayerContext } from "../context/PlayerContext";
import { useContext, useEffect, useState } from "react";

const DisplayAlbum = () => {
  const { id } = useParams();
  const [albumData, setAlbumData] = useState(null);
  const { playWithId, albumsData, songsData, track, play, pause, playStatus } =
    useContext(PlayerContext);
  const [hoveredSongId, setHoveredSongId] = useState(null);

  // 🔹 Load album details based on ID
  useEffect(() => {
    const foundAlbum = albumsData.find((item) => item._id === id);
    if (foundAlbum) {
      setAlbumData(foundAlbum);
    }
  }, [albumsData, id]);

  // 🔹 Handlers for hover effects
  const handleMouseEnter = (songId) => setHoveredSongId(songId);
  const handleMouseLeave = () => setHoveredSongId(null);

  if (!albumData) {
    return (
      <>
        <Navbar />
        <div className="text-center mt-20 text-gray-400">
          Loading album details...
        </div>
      </>
    );
  }

  const albumSongs = songsData.filter(
    (item) => item.album === albumData.name
  );

  return (
    <>
      <Navbar />

      {/* 🔹 Album Header Section */}
      <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
        <img className="w-48 rounded" src={albumData.image} alt="album cover" />
        <div className="flex flex-col gap-3">
          <p>Playlist</p>
          <h2 className="text-5xl font-bold mb-2 md:text-7xl">
            {albumData.name}
          </h2>
          <h4 className="text-gray-300">{albumData.desc}</h4>
          <p className="flex flex-wrap items-center text-gray-300">
            <img
              className="inline-block w-5 mr-2"
              src={assets.spotify_logo}
              alt="spotify_logo"
            />
            <b className="mr-2 text-white">Spotify</b>
            <span>• 1,323,154 likes</span>
            <b> • {albumSongs.length} songs </b>
            <span> - approx {Math.ceil(albumSongs.length * 3)} min</span>
          </p>
        </div>
      </div>

      {/* 🔹 Song List Header */}
      <div className="grid grid-cols-3 sm:grid-cols-[0.5fr_2fr_2fr_0.5fr] mt-10 mb-4 pl-2 text-[#a7a7a7]">
        <p>
          #<b className="ml-4">Title</b>
        </p>
        <p>Name</p>
        <p className="hidden sm:block">Date Added</p>
        <img
          className="m-auto w-4"
          src={assets.clock_icon}
          alt="clock_icon"
        />
      </div>
      <hr className="opacity-30" />

      {/* 🔹 Songs List */}
      {albumSongs.length > 0 ? (
        albumSongs.map((item, index) => (
          <div
            key={item._id}
            onClick={() =>
              hoveredSongId === item._id && playStatus
                ? pause()
                : playWithId(item._id)
            }
            className="grid grid-cols-3 sm:grid-cols-[0.5fr_2fr_2fr_0.5fr] gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff26] cursor-pointer transition-all duration-200"
            onMouseEnter={() => handleMouseEnter(item._id)}
            onMouseLeave={handleMouseLeave}
          >
            {/* 🔹 Song Number / Icon */}
            <div className="flex items-center w-10">
              {track && track._id === item._id && playStatus ? (
                <img
                  className={
                    hoveredSongId === item._id
                      ? "m-auto w-5 mr-4"
                      : "object-contain m-auto mr-4 w-5 h-5"
                  }
                  src={
                    hoveredSongId === item._id
                      ? assets.pause_icon
                      : assets.music_gif
                  }
                  alt="playing"
                />
              ) : hoveredSongId === item._id ? (
                <img
                  className="m-auto w-4 mr-4"
                  onClick={play}
                  src={assets.play_icon}
                  alt="play"
                />
              ) : (
                <b className="mr-4 text-[#a7a7a7]">{index + 1}</b>
              )}

              <img
                className="inline-block w-10 mr-5 rounded"
                src={item.image}
                alt={item.name}
              />
            </div>

            {/* 🔹 Song Info */}
            <p className="text-[15px] font-bold">{item.name}</p>
            <p className="text-[15px] hidden sm:block">5 days ago</p>
            <p className="text-[15px] text-center">{item.duration}</p>
          </div>
        ))
      ) : (
        <div className="text-center text-gray-400 py-10">
          No songs found in this album.
        </div>
      )}
    </>
  );
};

export default DisplayAlbum;
