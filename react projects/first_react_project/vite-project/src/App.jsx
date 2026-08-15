import './App.css'
import Completed from './pages/Completed.jsx'
import Home from './pages/HomePage.jsx'
import NotFound from './pages/NotFound.jsx'
import { Route , Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import { useState } from 'react'

function App() {
  const [tasks , setTasks]= useState([]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      <Navbar />

      <div className="flex-1 flex justify-center items-start py-10 px-4">
        <div className="w-full max-w-2xl">
          <Routes>
            <Route path='/' element={<Home tasks={tasks} setTasks={setTasks} />} />
            <Route path='/completed' element={<Completed tasks={tasks} />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </div>
      </div>

    </div>
  )
}

export default App