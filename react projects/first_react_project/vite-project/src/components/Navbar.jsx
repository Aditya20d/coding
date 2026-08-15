import { Link } from "react-router-dom";

function Navbar(){
  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4 py-3">
        
        <h1 className="text-xl font-semibold text-gray-800">
          TaskFlow
        </h1>

        <ul className="flex gap-6 text-gray-600 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-500 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/completed" className="hover:text-blue-500 transition">
              Completed
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;