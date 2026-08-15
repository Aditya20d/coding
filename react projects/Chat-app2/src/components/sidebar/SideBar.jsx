export default function SideBar() {
  return (
    <aside className="w-full md:w-80 border-r border-white/10 flex flex-col bg-white/5 backdrop-blur-md z-10 transition-all duration-300">
      <header className="p-5 border-b border-white/10 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-wide text-white">Messages</h1>
        <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
          <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </header>
      
      <div className="p-4">
        <div className="relative group">
          <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search messages..." 
            className="w-full bg-black/20 text-sm text-white placeholder-gray-400 rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-4">
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <div key={item} className="flex items-center p-4 hover:bg-white/10 cursor-pointer transition-colors border-l-2 border-transparent hover:border-indigo-500">
            <div className="relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-lg ${item % 2 === 0 ? 'bg-gradient-to-tr from-pink-500 to-orange-500' : 'bg-gradient-to-tr from-indigo-500 to-purple-500'}`}>
                U{item}
              </div>
              {item <= 2 && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-gray-900 rounded-full"></div>}
            </div>
            <div className="ml-4 flex-1">
              <div className="flex justify-between items-baseline">
                <h2 className="text-white font-medium text-sm">Design Friend {item}</h2>
                <span className="text-xs text-gray-400">12:30 PM</span>
              </div>
              <p className="text-gray-400 text-xs mt-1 truncate max-w-[180px]">Hey, have you checked out that new Tailwind v4 update? It looks amazing!!</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  )
}