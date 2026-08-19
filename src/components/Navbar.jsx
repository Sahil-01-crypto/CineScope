import React from 'react'
import { Clapperboard } from 'lucide-react'
const Navbar = () => {
  return (
    <div className='flex justify-between px-10 py-1 items-center'>

        <div className=' flex  items-center gap-4 font-bold text-3xl text-yellow-400'>
            <span className='text-3xl'><Clapperboard size={48} /></span> CineScope
        </div>

        <div className='font-semibold text-X1 flex gap-10'>
            <a href="">Home</a>
            <a href="">Movies</a>
            <a href="">Genres</a>
            <a href="">Favourite</a>
        </div>
      
    </div>
  )
}

export default Navbar
