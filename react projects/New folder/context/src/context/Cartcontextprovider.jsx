import Cartcontext from "./Cartcontext"
import { useState } from "react"

const data = [
  {
    id: 1,
    product: "shirt",
  },
  {
    id: 2,
    product: "phone",
  },
  {
    id: 3,
    product: "laptop",
  },
  {
    id: 4,
    product: "tv",
  },
]

function Cartcontextprovider({children}) {
  const [cart, setcart] = useState(data);

  function addCart(item) {
    setcart(item);
  }





  return (
    <>
      <Cartcontext.Provider value={{ cart, addCart }}>
        {children}

      </Cartcontext.Provider>
    </>
  )
}

export default Cartcontextprovider;