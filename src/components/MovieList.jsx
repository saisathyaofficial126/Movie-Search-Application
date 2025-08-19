import { Link } from "react-router-dom";

export const MovieList = ({ movies, pages,currentPage,setCurrentPage }) => {
  if (movies.length === 0) {
    return (
      <div className="text-center text-4xl text-red-600 p-6">
        <h1>Movies not found</h1>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-20 p-10  justify-center w-full ">
        {!movies || movies.length === 0 ? (
          <h1 className="text-center text-4xl text-white p-6 max-w-sm ">
            No movies found....
          </h1>
        ) : (
          movies.map((movie) => {
            return (
              <Link
                to={`movie/${movie.imdbID}`}
                key={movie.imdbID}
                className="text-white font-bold relative hover: pointer pb-1 
                hover:bg-white rounded-md hover:text-black transition delay-150 duration-300 ease-in-out hover:scale-100 w-75"
              >
                <div className="border-6 border-white h-96 rounded-md overflow-y-hidden overflow-x-hidden md:shrink-0 ">
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="transition delay-150 duration-300 ease-in-out hover:scale-110 object-cover"
                  />
                </div>
                <div className="p-2 text-md ">
                  <p className="overflow-hidden text-clip">{movie.Title}</p>
                  <span className="text-[#919191]">{movie.Year}</span>
                </div>
              </Link>
            );
          })
        )}
      </div>

      <div className="text-white text-center p-2">
        <button
         disabled = {currentPage<2}
          className=" m-2 px-2 py-1 hover:bg-gray-500 rounded-full cursor-pointer"
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>
        {[...Array(pages).keys()].splice(1).map((n,index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(n)}
            className ={`m-1 px-3 py-1 hover:bg-gray-500 rounded-full cursor-pointer ${currentPage===n && "bg-white text-black" }`}
          >
            {n}
          </button>
        ))}
        <button
          disabled = {currentPage==pages}
          className=" m-2 px-2 py-1 hover:bg-gray-500 rounded-full cursor-pointer"
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};
