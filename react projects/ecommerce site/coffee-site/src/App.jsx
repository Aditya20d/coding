import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import  Home  from './pages/home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

import Navbar from './components/Navbar'
import './App.css'
import ProductDetails from './pages/ProductDetiails'


function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/products/:id" element={<ProductDetails/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
