import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import AlbumItem from "./AlbumItem";

function BrowsePage() {
  const { albumsData } = useContext(PlayerContext);

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Browse Podcasts</h2>
      <p className="text-gray-400 mb-6">
        Explore popular albums and podcasts trending today.
      </p>
      <div className="flex flex-wrap gap-4">
        {albumsData.length ? (
          albumsData.map((album, index) => (
            <AlbumItem
              key={index}
              id={album._id}
              name={album.name}
              desc={album.desc}
              image={album.image}
            />
          ))
        ) : (
          <p>No albums available yet.</p>
        )}
      </div>
    </div>
  );
}

export default BrowsePage;
