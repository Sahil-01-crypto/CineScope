import { useEffect, useState } from "react";
import Moviecard from "../components/Moviecomponent/Moviecard";
import axios from "axios";
import ReactPaginateModule from "react-paginate";

const ReactPaginate = ReactPaginateModule.default;
const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [page, setpage] = useState(1);
  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/popular?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          },
        },
      );

      console.log(response.data.results);
      setMovies(response.data.results.slice(0, 12));
    };

    getData();
  }, [page]);

  return (
    <div className="my-1 h-screen w-screen">
      <div className="mx-32">
        <div className="font-bold text-3xl pb-2">All Movies</div>

        <div className="flex gap-15 flex-wrap gap-y-6">
          {movies.map((data) => {
            return (
              <Moviecard
                key={data.id}
                title={data.title}
                rating={data.vote_average}
                year={data.release_date}
                image={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
              />
            );
          })}
        </div>

       
      </div>
     <ReactPaginate
  pageCount={100}
  previousLabel="← Prev"
  nextLabel="Next →"
  onPageChange={(data) => {
    setpage(data.selected + 1);
  }}
  containerClassName="flex justify-center items-center gap-2 mt-10 mb-10"
  pageClassName="border border-gray-600 rounded-lg"
  pageLinkClassName="block px-4 py-2 hover:bg-yellow-400 hover:text-black transition"
  activeClassName="bg-yellow-400 text-black"
  previousClassName="border border-gray-600 rounded-lg"
  previousLinkClassName="block px-4 py-2 hover:bg-yellow-400 hover:text-black transition"
  nextClassName="border border-gray-600 rounded-lg"
  nextLinkClassName="block px-4 py-2 hover:bg-yellow-400 hover:text-black transition"
  disabledClassName="opacity-40 cursor-not-allowed"
  breakClassName="px-2"
  breakLinkClassName="px-2"
 />
    </div>
  );
};

export default Movies;
