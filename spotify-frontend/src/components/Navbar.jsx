import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/frontend-assets/assets";
import { PlayerContext } from "../context/PlayerContext";

function Navbar() {
  const navigate = useNavigate();
  const { songsData, albumsData, setSongsData, originalSongsData } = useContext(PlayerContext);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    if (value === "") {
      setSongsData(originalSongsData);
      return;
    }

    const filtered = originalSongsData.filter(
      (song) =>
        song.name.toLowerCase().includes(value) ||
        song.desc.toLowerCase().includes(value) ||
        song.album.toLowerCase().includes(value)
    );
    setSongsData(filtered);
  };

  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2">
          <img onClick={() => navigate(-1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_left} alt="arrow_left" />
          <img onClick={() => navigate(1)} className="w-8 bg-black p-2 rounded-2xl cursor-pointer" src={assets.arrow_right} alt="arrow_right" />
        </div>

        {/* 🔍 Search Bar */}
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search songs or albums..."
          className="w-64 md:w-80 bg-[#121212] text-white px-4 py-2 rounded-2xl border border-gray-500 focus:outline-none"
        />

        <div className="flex items-center gap-4">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer">
            Explore Premium
          </p>
          <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer">Install App</p>
          <p className="bg-sky-400 text-black w-7 h-7 rounded-full flex items-center justify-center">N</p>
        </div>
      </div>
    </>
  );
}

export default Navbar;
