import {
  Menu,
  Search,
  Play,
  Heart,
  MoreVertical,
  CirclePlay,
} from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";


function App() {
  const [song, setSong] = useState([]);
  const [current, SetCurrent] = useState();
  useEffect(() => {
    axios
      .get(
        "https://saavn.sumit.co/api/search/songs?query=tophits&page=0&limit=10"
      )
      .then((response) => {
        setSong(response.data.data.results);
        console.log(response.data.data.results);
      })
      .catch((error) => {
        console.error("Error fetching songs:", error);
      });
  }, []);

  const handleCurrentplay = (song) => {
    SetCurrent(song);
  };

  console.log(current)
  
  return (
    <div className="min-h-screen bg-[#0B1120] text-white font-sans p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-gray-400" />
        </button>
        <div className="flex-1 max-w-2xl mx-auto relative flex items-center">
          <div className="relative w-full">
            <input
              type="text"
              defaultValue="top hits"
              className="w-full bg-[#1A2236] text-white pl-4 pr-12 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-transparent placeholder-gray-400"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-[#0066B2] rounded-full hover:bg-[#005299] transition-colors cursor-pointer">
              <Search className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
        <div className="w-10"></div> {/* Spacer for balance */}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        {/* Top Result Section */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-bold text-white">Top Result</h2>
          <div className="bg-[#121826] p-5 rounded-3xl hover:bg-[#1A2236] transition-colors group relative cursor-pointer">
            <div className="relative aspect-square mb-4 overflow-hidden rounded-lg shadow-lg">
              {/* Using a placeholder image that resembles the album art */}
              <img
                src="https://c.saavncdn.com/184/Shree-Hanuman-Chalisa-Hanuman-Ashtak-Hindi-2011-20221205205953-500x500.jpg"
                alt="Shree Hanuman Chalisa"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/400x400/orange/white?text=Hanuman+Chalisa";
                }}
              />
            </div>

            <h3 className="text-2xl font-bold mb-1 text-white">
              c
            </h3>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
              <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs text-white">
                T-Series
              </span>
              <span>•</span>
              <span>139.8M views</span>
            </div>
            <div className="text-gray-500 text-sm">
              Singer: HARIHARAN
              <br />
              Artist: GULSHAN KUMAR
            </div>

            {/* Play Button */}
            <button className="absolute bottom-4 right-4 w-12 h-12 bg-[#1ED760] rounded-full flex items-center justify-center shadow-lg shadow-green-500/20 hover:scale-105 transition-transform opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 cursor-pointer">
              <Play className="w-6 h-6 text-black fill-black ml-1" />
            </button>
          </div>
        </div>

        {/* Songs List Section */}
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-xl font-bold text-white">Songs</h2>
          <div className="bg-[#121826] rounded-3xl p-2">
            {song.map((song, index) => (
              <div
                key={song.id}
                onClick={() => handleCurrentplay(song)}
                className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span className="w-6 text-center text-gray-400 font-medium group-hover:hidden">
                  {index + 1}
                </span>
                <button className="w-6 hidden group-hover:flex justify-center text-white">
                  <Play className="w-4 h-4 fill-white" />
                </button>

                <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 bg-gray-700">
                  <img
                    src={song.image[2].url}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-medium truncate">
                    {song.name}
                  </h4>
                  <p className="text-gray-400 text-sm truncate">
                    {song.artist}
                  </p>
                </div>

                <div className="flex items-center gap-6 text-gray-400">
                  <span className="text-sm tabular-nums">
                    {`${Math.floor(song.duration / 60)}:${(song.duration % 60)
                      .toString()
                      .padStart(2, "0")}`}
                  </span>
                  <button className="hover:text-white transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="hover:text-white transition-colors">
                    <CirclePlay className="w-5 h-5" />
                  </button>
                  <button className="hover:text-white transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
