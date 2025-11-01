import { useEffect, useState } from 'react';
import './App.css';
import SearchIcon from './search.svg'
import MovieCard from './MovieCard';

//56541f84 Api Key


const API_URL = 'https://www.omdbapi.com?apikey=56541f84'
const movie1 ={
    "Title": "Fighting, Flying and Driving: The Stunts of Spiderman 3",
    "Year": "2007",
    "imdbID": "tt1132238",
    "Type": "movie",
    "Poster": "https://m.media-amazon.com/images/M/MV5BNTI3NDE1ZmEtMTRiMS00YTY4LTk0OGItNjY4YmI0MDM4OGM4XkEyXkFqcGdeQXVyODE2NDgwMzM@._V1_SX300.jpg"
}

function App () {
  const [movies, setMovies] =useState([]);
  const[searchTerm, setSearchTerm] =useState('')                                               

  const searchMovies= async (title)=>{
    const response = await fetch(`${API_URL}&s=${title}`);  //“Give me all movies that match ‘Spiderman’.”
     const data = await response.json();    // First Wait for the data before continuing then Convert the response in to JSON
    //  console.log(data.Search); // Do something with the search 
    setMovies(data.Search);
     
  }
useEffect(()=>{   //Run code when component loads
searchMovies('Spiderman') //“When the app starts, call searchMovies to fetch data from the API.”
},[]);


return(
<>  
<div className='app'>
<h1>MovieYard demo by M.Hadi</h1>
<div className='search'>
  <input type="text" placeholder='Search for movies' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
  <img src={SearchIcon} alt="search"  onClick={()=>searchMovies(searchTerm)} />
 
</div>
{
  movies?.length > 0
  ? (<div className='container'>
    {movies.map((movie)=>(
      <MovieCard movie={movie}/>
    ))}
  {/* <MovieCard movie1={movie1}/> */}
</div>) : (
  <div className='empty'>
<h2>No moveis found</h2>
  </div>
)
}




</div>
</>
)
}
export default App

