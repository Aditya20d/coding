import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Cyberpunk', 'Space', 'Abstract', 'Nature', 'Sci-Fi'];

  // Mock wallpapers
  const wallpapers = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    title: `Digital Dreamscape ${i + 1}`,
    category: categories[(i % 5) + 1],
    price: i % 2 === 0 ? 'Free' : '$2.99',
    resolution: '4K',
  }));

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">Explore</h1>
          <p className="text-gray-400">Discover your next masterpiece.</p>
        </div>
        
        <div className="flex flex-1 max-w-md gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search wallpapers..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors"
            />
          </div>
          <button className="glass-panel-hover px-4 rounded-lg flex items-center gap-2 text-white border border-white/10">
            <Filter className="w-5 h-5 text-[var(--color-neon-blue)]" />
          </button>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-4 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 font-medium text-sm ${
              activeCategory === cat 
                ? 'bg-[var(--color-neon-blue)] text-black shadow-[0_0_15px_rgba(0,243,255,0.4)]' 
                : 'glass-panel text-gray-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 ml:grid-cols-3 lg:grid-cols-4 gap-6">
        {wallpapers.map((wp) => (
          <motion.div 
            key={wp.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group relative"
          >
            <Link to={`/wallpaper/${wp.id}`} className="block">
              <div className="glass-panel rounded-xl overflow-hidden aspect-[4/5] relative">
                
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-gray-600">
                  Image {wp.id}
                </div>

                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 text-xs font-bold rounded-md bg-black/60 backdrop-blur-md border border-white/10 ${
                    wp.price === 'Free' ? 'text-green-400' : 'text-[var(--color-neon-purple)]'
                  }`}>
                    {wp.price}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="px-2 py-1 text-xs font-semibold rounded-md bg-black/60 backdrop-blur-md text-gray-300 border border-white/10">
                    {wp.resolution}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-bold mb-1 truncate">{wp.title}</h3>
                  <p className="text-[var(--color-neon-blue)] text-sm">{wp.category}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
