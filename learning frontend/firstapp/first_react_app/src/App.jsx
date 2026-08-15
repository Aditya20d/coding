import { useState } from "react"


function App() {
  

  let [counter , setCounter] = useState(0);
  function addvalue(){
    if(counter <= 20){

    
    counter = counter + 1;
    setCounter(counter);}
  }
  function removevalue(){
    if (counter >= 0){
    counter = counter -1 ;
    setCounter(counter);}
  }



  return (
    <>
    <h1>aditya</h1>
    <h2>counter : {counter}</h2>
    <button onClick={addvalue}>add value</button>
    <button onClick={removevalue}>removevalue</button>

    
    
    </>
    
  )
}

export default App
