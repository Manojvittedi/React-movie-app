import React from 'react'
import '../App.css'


const MovieList = ({updatedMovies}) => {
  return (
    <div>
        <table className='movie-table'>
            <thead>
                <tr>
                    <th >Title</th>
                    <th >Genre</th>
                    <th >Year</th>
                </tr>
            </thead>
            <tbody>
                {updatedMovies.map((movie,index)=>{
                    return (
                        <tr key={index}>
                            <td>{movie.title}</td>
                            <td>{movie.genre}</td>
                            <td>{movie.year}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    </div>
  )
}

export default MovieList