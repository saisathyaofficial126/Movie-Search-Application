import { useState,useEffect } from "react"


export const SearchBar = ({handleSearch,setSearchTerm,searchTerm}) =>{
   
    

    // useEffect(() =>{
    //      handleSearch(searchTerm)
    // },[searchTerm])




    return( 
        <div className="flex gap-10">
            <input type="text" name="search"
            placeholder="Search for Movies"
            value={searchTerm}
            onChange={(e) =>setSearchTerm(e.target.value)}
            className="px-4 py-2 rounded-md border-3 w-80 required:false"
            />
            <button onClick={() =>handleSearch(searchTerm)}
            className=" px-4 py-1 rounded-md bg-linear-to-r from-black to-white cursor-pointer"
            >Search</button>
        </div>
    )
}