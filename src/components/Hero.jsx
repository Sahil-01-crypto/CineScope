
import { Link } from "react-router-dom";
import HomeMovieCard from "./HomeMovieCard";
import {MoveRight} from "lucide-react"
const Hero = () => {

const arr = [
  {
    Movieimage: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    Moviename: "Interstellar",
    rating: "8.7",
    releaseDate: "2014",
  },
  {
    Movieimage: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    Moviename: "Oppenheimer",
    rating: "8.1",
    releaseDate: "2023",
  },
  {
    Movieimage: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    Moviename: "The Dark Knight",
    rating: "8.5",
    releaseDate: "2008",
  },
];
  return (
    <div className="px-25 flex justify-between text-white p-10">
      {/* LEFT SIDE */}
      <div>
        <div className="text-5xl font-semibold w-150 pb-1">Discover</div>

        <div className="text-5xl font-semibold w-150 pb-3">your Next</div>

        <div className="text-5xl font-semibold w-150 text-yellow-400">
          favourite movie
        </div>


        <p className=" text-[15px] text-gray-400 pt-4 w-100 pb-3 ">
          Explore thousands of movies, find ratings, read reviews and add to
          your watchlist
        </p>

        <div className=" w-170 h-82  ">
          <div className="flex justify-between ">
            <div className="text-2xl font-semibold  pb-6">Trending Now </div>
            <Link to={"/movies"}  className="font-semibold text-yellow-400 flex gap-2 border-2 border-yellow-400 px-6 py-1 my-2 items-center rounded-3xl">View All <MoveRight/></Link>
          </div>

          <div className="flex gap-10">
            {arr.map((data)=>{
              return   <HomeMovieCard movieimg = {data.Movieimage} moviename = {data.Moviename} rating={data.rating} releasedate={data.releaseDate} />
            })}
           
              
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="relative w-[600px] h-[500px] overflow-hidden">
        <div
          className="
      absolute
      right-[-100px]
      top-[-80px]
      w-[650px]
      h-[600px]
      rotate-[-6deg]
      scale-110

    "
        >
          <img
            className="w-full h-full object-cover"
            src="https://assets.nflxext.com/ffe/siteui/vlv3/ea534f76-b87f-4720-9605-cb29cfd9fefe/web/IN-en-20260810-TRIFECTA-perspective_5a83c581-2878-466b-87a0-19d0bf50f4bc_large.jpg"
            alt="Movie collection"
          />

          <div
            className="
      absolute inset-0
      bg-gradient-to-r
      from-black
      via-black/30
      to-transparent
    "
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
