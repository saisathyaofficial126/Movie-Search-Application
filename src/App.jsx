import { useState, useEffect, useCallback } from "react";
import { useNavigate,BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SearchBar } from "./components/SearchBar";
import { MovieDetail } from "./components/MovieDetail";
import { MovieDetails, SearchMovie } from "./api";
import { MovieList } from "./components/MovieList";
import { FilterDropDown } from "./components/FilterDropDown";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const PAGE_SIZE = 1;

  const handleSearch = useCallback(async (searchTerm,currentPage) => {
    try {
      if(searchTerm===""){
        setCurrentPage(1)
      }
      const data = await SearchMovie(searchTerm,filter,currentPage);
      if (data) {
        setMovies(data.Search || []);
      } else {
        console.log("no data");
      }
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  },[searchTerm,filter])
  console.log(movies);
  console.log(filter);

  // setting the filter change
  const handleFilterChange = (type) => {
   setFilter(type);
  };
   
  //function to run when the dependencies change(search bar, filter, page number)
  useEffect(() => {
    handleSearch(searchTerm,currentPage);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    //handleFilterChange(filter)
  },[searchTerm,filter,currentPage]);


  // default movies  for the first time
  useEffect(() => {
    // setCurrentPage(1)
    handleSearch("movies");
  },[]);


  const totalMovies = movies.length;
  const pages = Math.ceil(totalMovies / 1)
  console.log(pages)

  //pagination numbers

  if (error) {
    return <h1 className="text-center text-2xl font-bold text-red-600">{error}</h1>;
  }

  if (loading) {
    return (
      <h1 className=" text-center items-center min-h-screen bg-black text-2xl font-bold text-green-600">
        Please wait while your movies are loading.......
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Router>
        <header className="sticky top-0 lg:flex bg-red-500 p-2 justify-between justfy-center font-bold text-white z-90 md:block sm:block sm:gap-5">
          <h1 className="text-3xl p-4 font-sans italic font-extrabold">
            Movie Search
          </h1>
          <SearchBar
            handleSearch={handleSearch}
            setSearchTerm={setSearchTerm}
            searchTerm={searchTerm}
          />
          <FilterDropDown
            filter={filter}
            handleFilterChange={handleFilterChange}
          />
        </header>

        <main>
          <Routes>
            <Route path="/" element={<MovieList movies={movies} pages = {pages} currentPage = {currentPage} setCurrentPage  = {setCurrentPage}/>} />
            <Route path="movie/:id" element={<MovieDetail />} />
          </Routes>
        </main>
      </Router>

    </div>
  ); 
}

export default App;
