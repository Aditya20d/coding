import { useState } from 'react'


function App() {
  const [colour, setColour] = useState("olive")

  return (
    <>
    <div className="w-screen h-screen flex flex-row flex-nowrap justify-center items-center  " style={{backgroundColor: colour}}>


      <div className="w-9/10 h-1/10 flex flex-row flex-nowrap justify-around items-center rounded-full  " style={{backgroundColor:"white"}}>
        <div className="w-1/10 h-7/10 flex flex-col flex-nowrap justify-center justify-items-center bg-red-500 rounded-full" ></div>
        <div className="w-1/10 h-7/10 flex flex-col flex-nowrap justify-center justify-items-center bg-red-500 rounded-full" ></div>
        <div className="w-1/10 h-7/10 flex flex-col flex-nowrap justify-center justify-items-center bg-red-500 rounded-full" ></div>
      </div>
    </div>
      
    </>
  )
}

export default App
