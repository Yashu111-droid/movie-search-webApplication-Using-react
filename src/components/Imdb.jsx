import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./imdb.css"
import Movie from './Movie';
import { use } from 'react';
import Pagenot from './Pagenot';
import Loader from './Loader';

function Imdb() {
    let [movie,setmovie]=useState([])
    let [movietitle,setmovietitle]=useState("Game");
    let [notfound,setnotfound]=useState(true)

    // console.log(movie)

    let getmovies=async ()=>{    
         try{
        let mymovies=await axios.get(`https://omdbapi.com/?s=${movietitle}&apikey=21d73543`)
            setmovie(mymovies.data)
            setnotfound(false)
       }
       catch(err){
        console.log(err)
       }
    }

    let moviename=({target:{value}})=>{
      setmovietitle(value)
    }

    useEffect(()=>{
      getmovies()
    },[movietitle])
    
    if(movietitle==""){
      setmovietitle("Game")
    }


  return (
    <div className='main'>
       <div>
         <h1>IMDB Movies</h1>
        <div className='movie'>
          <input type="search" placeholder='Enter movie name' onKeyUp={moviename} />
        </div>
       </div>
      <div className='data'>
        {notfound && <Loader/>}
        {movie.Response=="True"?<Movie movie={movie}/>:<Pagenot/>}
      </div>
    </div>
  )
}

export default Imdb
