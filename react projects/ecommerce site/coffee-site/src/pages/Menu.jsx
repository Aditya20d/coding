import products from "../data/product.js";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <div>
      <h1>Our Menu</h1>

      {products.map((product) => (
        <div key={product.id}>
          <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
          <p>₹{product.price}</p>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Menu;