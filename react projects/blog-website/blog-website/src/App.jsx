import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function HandleClick(){
    console.log("hello")


  }

  return (
    <>
    <h1 className="h-20 w-20 p-20 bg-blue-500" >hello world</h1>
    <button className="h-20 w-20 p-20 bg-blue-500" onClick={HandleClick}></button>
      
    </>
  )
}

export default App
