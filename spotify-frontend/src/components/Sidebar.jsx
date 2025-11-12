import { useNavigate } from 'react-router-dom';
import { assets } from './../assets/frontend-assets/assets';

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className='w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex'>
      {/* --- Top Section --- */}
      <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
        <div onClick={() => navigate("/")} className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className='w-6' src={assets.home_icon} alt="home icon" />
          <p className='font-bold'>Home</p>
        </div>

        <div onClick={() => navigate("/search")} className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className='w-6' src={assets.search_icon} alt="search icon" />
          <p className='font-bold'>Search</p>
        </div>
      </div>

      {/* --- Bottom Section (Library) --- */}
      <div className="bg-[#121212] h-[85%] rounded overflow-y-auto">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img className='w-8' src={assets.stack_icon} alt="stack_icon" />
            <p className="font-semibold">Your Library</p>
          </div>
          <div className='flex items-center gap-3'>
            <img className='w-5' src={assets.arrow_icon} alt="arrow_icon" />
            <img className='w-5' src={assets.plus_icon} alt="plus_icon" />
          </div>
        </div>

        {/* --- Create Playlist Section --- */}
        <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4">
          <h1>Create your first playlist</h1>
          <p className='font-light'>It&apos;s easy, we will help you</p>
          <button
            onClick={() => navigate("/create-playlist")}
            className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'
          >
            Create Playlist
          </button>
        </div>

        {/* --- Browse Podcasts Section --- */}
        <div className="p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start mt-4 gap-1 pl-4">
          <h1>Let&apos;s find some podcasts to follow</h1>
          <p className='font-light'>We&apos;ll keep you updated on new episodes</p>
          <button
            onClick={() => navigate("/browse")}
            className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'
          >
            Browse Podcasts
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
