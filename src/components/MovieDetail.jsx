import { MovieDetails } from "../api";
import { useParams } from "react-router-dom";
import { useState,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/arrow_back_24dp_666666_FILL0_wght400_GRAD0_opsz24.png"


export const MovieDetail = () =>{
    const {id} = useParams();
    const navigate = useNavigate();
   


    const [movie,setMovie]  = useState(null);

    useEffect(() =>{
        const movieDetail = async () =>{
          try{
              const data = await MovieDetails(id)
                setMovie(data)
            }
            catch(error){
             console.log(error)
            }
        }
        movieDetail()
    },[id])


    if(!movie){
        return <h1 className="text-white text-center text-4xl max-h-screen">Loading Movie please wait......</h1>
    }

    return(
        <div>
            <div onClick={() =>navigate(-1)} className="text-white mt-10 mx-10 ">
                <button className="px-3 py-1 rounded-full cursor-pointer hover:bg-gray-600">
                 Back
                </button>
                </div>
            
            <div className="text-white lg:flex justify-center lg:gap-50 p-20 h-screen sm:block sm:shrink-0 md:block md:gap-10">
           
              <div>
                 <img src={movie.Poster} alt={movie.Title} className="border-6 border-white h-96 rounded-md" />
              </div>
              <div className="block gap-10 h-auto w-xl lg:mt-0 md:mt-5 sm:mt-5 justify-center">
                    <h1 className="text-3xl"><strong>{movie.Title}</strong></h1>
                    <p className="text-[#919191] text-xl"><strong>{movie.Year}</strong></p>
                    <p className=" text-xl"><strong>{movie.Genre}</strong></p>
                    <p className=" text-xl"><strong>IMDB Rating : {movie.Ratings[0].Value}</strong></p>
                    <p className=" text-l text-[#919191] text-clip"><strong>Plot : {movie.Plot}</strong></p>
              </div>
            
            </div>

        </div>
      
    )
}