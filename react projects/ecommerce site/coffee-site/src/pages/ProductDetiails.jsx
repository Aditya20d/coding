import {useParams} from 'react-router-dom'
import products from "../data/product.js"


function ProductDetails(){

  const {id} = useParams();

  const product = products.find(
    (item)=>item.id === Number(id)
  )


  if(!product){
    return(<>
    <h1>Page not found</h1>
    
    </>)
  }
  return(
    <>
    <div>
      <h1>{product.name}</h1>
      <p>{product.category}</p>
      <p>{product.price}</p>
    </div>
    </>
  )
}

export default ProductDetails;