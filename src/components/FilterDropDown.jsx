export const FilterDropDown = ({handleFilterChange}) =>{



    return(
       <select onChange={(e) => handleFilterChange(e.target.value)} className="text-white border-3 px-5 rounded-md bg-red-500">
        <option value="">All</option>
         <option value="movie">Movies</option>
          <option value="series">Series</option>
       </select>
    )
}