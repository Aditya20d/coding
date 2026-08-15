const Categories = () => {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl font-display font-bold text-white mb-2">Categories</h1>
      <p className="text-gray-400 mb-12">Browse by thematic collections.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {['Cyberpunk', 'Space', 'Abstract', 'Nature', 'Retro Vaporwave', 'Minimalist'].map(cat => (
          <div key={cat} className="glass-panel-hover rounded-xl overflow-hidden aspect-video relative flex items-center justify-center group cursor-pointer border border-white/5">
             <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black z-0 group-hover:scale-105 transition-transform duration-500"></div>
             <h3 className="relative z-10 text-2xl font-bold text-white tracking-widest uppercase shadow-black drop-shadow-lg group-hover:text-[var(--color-neon-blue)] transition-colors">
               {cat}
             </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
