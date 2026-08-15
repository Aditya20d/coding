import "./App.css"

function App() {
  const navItems = ["Home", "Cart", "Contact", "About"];

  return (
    <nav className="bg-blue-950 h-12 flex items-center justify-between px-6">
      
      {/* Left */}
      <div className="flex items-center gap-6 text-white">
        <img
          src="https://png.pngtree.com/element_pic/00/16/09/2057e0eecf792fb.jpg"
          className="h-8 w-8"
        />

        {navItems.map((item) => (
          <a key={item} href="#" className="hover:text-gray-300">
            {item}
          </a>
        ))}
      </div>

      {/* Right */}
      <form className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Search..."
          className="px-2 py-1 rounded outline-none"
        />
        <button className="bg-white px-3 py-1 rounded text-black">
          Search
        </button>
      </form>
    </nav>
  );
}

export default App;