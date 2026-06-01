import React from 'react'

const GenreFilter = ({handleClear,genres,handleClick}) => {
  return (
    <div className='genre-container'>
        <h1>Filter by Genre</h1>
        <div className='genre-btns'>
        {genres.map((genre,index)=>{
            return (
                <button key={index} onClick={()=>{
                    handleClick(genre)
                }}>{genre}</button>
            )
        })}
        <button style={{backgroundColor:'black',color:'white'}} onClick={()=>{handleClear()}}>clearFilter</button>
        </div>
        
    </div>
  )
}

export default GenreFilter