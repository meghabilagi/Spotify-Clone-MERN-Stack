import { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";
import SongsItem from "./SongsItem";
import AlbumItem from "./AlbumItem";

function SearchPage() {
  const { songsData, albumsData } = useContext(PlayerContext);
  const [query, setQuery] = useState("");

  const filteredSongs = songsData.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc?.toLowerCase().includes(query.toLowerCase())
  );

  const filteredAlbums = albumsData.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Search</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for songs or albums..."
        className="w-full p-3 mb-6 rounded bg-[#1f1f1f] text-white focus:outline-none focus:ring focus:ring-green-600"
      />

      {query ? (
        <>
          <h3 className="text-xl mb-3 font-semibold">Songs</h3>
          <div className="flex gap-4 flex-wrap">
            {filteredSongs.length ? (
              filteredSongs.map((item, index) => (
                <SongsItem
                  key={index}
                  id={item._id}
                  name={item.name}
                  desc={item.desc}
                  image={item.image}
                />
              ))
            ) : (
              <p className="text-gray-400">No matching songs found.</p>
            )}
          </div>

          <h3 className="text-xl mt-8 mb-3 font-semibold">Albums</h3>
          <div className="flex gap-4 flex-wrap">
            {filteredAlbums.length ? (
              filteredAlbums.map((item, index) => (
                <AlbumItem
                  key={index}
                  id={item._id}
                  name={item.name}
                  desc={item.desc}
                  image={item.image}
                />
              ))
            ) : (
              <p className="text-gray-400">No matching albums found.</p>
            )}
          </div>
        </>
      ) : (
        <p className="text-gray-400">Start typing to search songs or albums.</p>
      )}
    </div>
  );
}

export default SearchPage;
