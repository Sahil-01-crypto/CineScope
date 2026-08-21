import React from 'react'

const Moviecard = (props) => {
  return (
    <div>
      <div className='  border-2 border-gray-700 h-60 w-40 rounded-2xl   overflow-hidden'>
            <div className='h-40 w-full bg-gray-500 overflow-hidden '>
              <img className='h-full w-full ' src={props.image} alt="" />
            </div>
            <div className='pt-0.5 pl-1 line-clamp-1'>{props.title} </div>
            <div className=' pl-1 text-yellow-400 font-semibold'>⭐ {props.rating}</div>
            <div className=' pl-1 text-gray-400'>{props.year}</div>
          </div>
    </div>
  )
}

export default Moviecard
