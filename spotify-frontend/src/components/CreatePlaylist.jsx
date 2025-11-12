import { useState } from "react";

function CreatePlaylist() {
  const [playlistName, setPlaylistName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playlistName.trim()) return;
    setMessage(`✅ Playlist "${playlistName}" created successfully!`);
    setPlaylistName("");
  };

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Create Playlist</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
          placeholder="Enter playlist name"
          className="p-3 bg-[#1f1f1f] rounded text-white w-full max-w-md mb-4"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-green-600 hover:bg-green-700 rounded text-white"
        >
          Create
        </button>
      </form>

      {message && <p className="mt-4 text-green-400">{message}</p>}
    </div>
  );
}

export default CreatePlaylist;
