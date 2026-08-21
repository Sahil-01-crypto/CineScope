import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Homecomponent/Hero'
import { Routes  , Route } from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'

const App = () => {
  return (
    <div className='bg-black h-screen w-screen '>
     
      <Navbar/>
       <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/movies' element={<Movies/>}></Route>
      </Routes>
     

    </div>
  )
}

export default App
