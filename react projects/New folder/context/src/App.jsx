import { useState } from 'react'
import './App.css'
import Cartcontextprovider from './context/Cartcontextprovider'
import Home from './pages/Home'

function App() {
  

  return (
    <>
    <Cartcontextprovider>
      <Home>
        
      </Home>



    </Cartcontextprovider>

      
    </>
  )
}

export default App
