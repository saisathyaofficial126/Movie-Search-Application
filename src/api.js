const API_KEY = "51c4bff1";
const API_URL = "https://www.omdbapi.com/";
import axios from "axios";

//Search functionality API

export const SearchMovie = async (searchTerm,type,currentPage) => {
  try {
      const response = await axios.get(`${API_URL}?s=${searchTerm}&type=${type}&page=${currentPage}&apikey=${API_KEY}`);
      console.log(response.data)
      console.log(searchTerm,type)
      return response.data
       
    } catch (error) {
        console.log(error, "error fetching search");
    }
    
};

export const MovieDetails = async (id) => {
  try {
    const response = await axios.get(`${API_URL}?i=${id}&apikey=${API_KEY}`);
    console.log(response)
    return response.data
  } catch (error) {
    console.log(error, "error fetching search");
  }
};

