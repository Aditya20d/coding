import logo from "../assets/PPixelVaultNav.png"
import { Link,useNavigate } from "react-router-dom"
import "../styles/components/Navbar.css"

export function Navbar() {

  const navLinks = [
    {
      name: "Categories",
      path: "/categories"
    },
    {
      name: "Trending",
      path: "/trending"
    },
    {
      name: "About",
      path: "/about"
    }

  ];
  const navigate = useNavigate()
  return (
    <>
      <nav className="nav-container">

        

          <Link to="/" className="navbar-brand">
            <img src={logo} height={100} width={100} className="navbar_logo" />
          </Link>

      
        <div className="SearchBar-container">
          <input type="text" className="search"/>
          <button className="search">search</button>
        </div>
        <div className="login-link-container">
          <ul className="nav-links-container"> 
            {navLinks.map((link, index) => {
              return <li className="links" key={index}><Link to={link.path}>{link.name}</Link></li>
            })}
          </ul>
          <button className="login-btn " onClick={()=>{
            navigate("/login",{replace:true})

          }}>Login</button>
          <Link to="/cart">
          <div className="cart-btn">
            Cart
          </div>
          </Link>

        </div>


      </nav>
    </>
  )
}