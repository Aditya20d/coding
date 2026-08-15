import Cartcontext from "../context/Cartcontext"
import { useContext } from "react";


function Home(){
  const {cart,addCart} = useContext(Cartcontext)

  return(
    <>
    <h1>welcome to Home</h1>
    <ul>
      {cart.map((item)=>{
         return <li key={item.id}>{item.product}</li>
      })
    }
    </ul>


    </>
  )
}

export default Home;