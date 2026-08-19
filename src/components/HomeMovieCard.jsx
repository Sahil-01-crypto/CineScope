import React from 'react'

const HomeMovieCard = (props) => {
  return (
    <div>
      <div className="h-55 w-45  rounded-2xl overflow-hidden">
              <img
                className="h-full w-full"
                src={props.movieimg}
                alt=""
              />
            </div>
            <div className="font-semibold ">{props.moviename}</div>
            <div className="text-gray-400 text-yellow-400 font-semibold"> ⭐ {props.rating}</div>
            <div className="text-gray-400">{props.releasedate}</div>
    </div>
  )
}

export default HomeMovieCard
