import { Link } from "react-router-dom";
import HomeMovieCard from "./HomeMovieCard";
import { MoveRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
const Hero = () => {
 const movies = [
  {
    title: "Interstellar",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.7,
    year: 2014
  },
  {
    title: "Inception",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    rating: 8.8,
    year: 2010
  },
  {
    title: "The Dark Knight",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0,
    year: 2008
  },
  {
    title: "Oppenheimer",
    image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    rating: 8.6,
    year: 2023
  },
  {
    title: "The Matrix",
    image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    rating: 8.7,
    year: 1999
  },
  {
    title: "Avengers: Endgame",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    rating: 8.4,
    year: 2019
  },
  {
    title: "Dune: Part Two",
    image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    rating: 8.6,
    year: 2024
  },
  {
    title: "Spider-Man: No Way Home",
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    rating: 8.2,
    year: 2021
  },
  {
    title: "Parasite",
    image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    rating: 8.5,
    year: 2019
  },
  {
    title: "Joker",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    rating: 8.3,
    year: 2019
  }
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

        <div className=" w-170 h-90  overflow-hidden">
          <div className="flex justify-between   ">
            <div className="text-2xl font-semibold  pb-6">Trending Now </div>
            <Link
              to={"/movies"}
              className="font-semibold text-yellow-400 flex gap-2  px-6 py-1 my-2 items-center rounded-3xl"
            >
              View More <MoveRight />
            </Link>
          </div>

          <Swiper
            modules={[Autoplay]}
            slidesPerView={3}
            spaceBetween={20}
            loop={true}
            speed={5000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            allowTouchMove={true}
          >
            {movies.map((data) => {
              return (
                <SwiperSlide key={data.title}>
                  <HomeMovieCard
                    movieimg={data.image}
                    moviename={data.title}
                    rating={data.rating}
                    releasedate={data.year}

                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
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
