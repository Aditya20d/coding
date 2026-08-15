import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Download, ShieldCheck, Heart, Share2, Maximize2 } from 'lucide-react';

const WallpaperDetails = () => {
  const { id } = useParams();

  // Mock data
  const wallpaper = {
    id,
    title: 'Neon Genesis Structure',
    description: 'A deeply detailed futuristic mega-structure glowing with neon purple and cyan hues. Perfect for OLED displays.',
    price: '$4.99',
    resolution: '3840 x 2160 (4K UHD)',
    format: 'PNG',
    aspectRatio: '16:9',
    category: 'Cyberpunk',
    tags: ['Neon', 'Dark', 'City', 'Sci-Fi'],
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-400 mb-8 flex gap-2">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link to="/explore" className="hover:text-white transition-colors">Explore</Link>
        <span>/</span>
        <span className="text-[var(--color-neon-blue)]">{wallpaper.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Image Preview */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full glass-panel rounded-2xl overflow-hidden aspect-video relative group"
          >
            {/* Image Placeholder */}
            <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-gray-500">
              High Resolution Image Preview ({id})
            </div>
            
            <button className="absolute top-4 right-4 p-3 glass-panel-hover rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-5 h-5 text-white" />
            </button>
          </motion.div>

          <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-gray-400 hover:text-[var(--color-neon-pink)] transition-colors">
                <Heart className="w-5 h-5" /> <span className="text-sm font-medium">Favorite</span>
              </button>
              <button className="flex items-center gap-2 text-gray-400 hover:text-[var(--color-neon-blue)] transition-colors">
                <Share2 className="w-5 h-5" /> <span className="text-sm font-medium">Share</span>
              </button>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              100% Secure Checkout
            </div>
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="lg:col-span-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-28"
          >
            <h1 className="text-3xl font-display font-bold text-white mb-2">{wallpaper.title}</h1>
            <p className="text-[var(--color-neon-blue)] font-medium mb-6">{wallpaper.category}</p>
            
            <div className="text-4xl font-bold text-white mb-6 tracking-tight">
              {wallpaper.price}
            </div>

            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              {wallpaper.description}
            </p>

            {/* Actions */}
            <div className="space-y-4 mb-10">
              <button className="w-full py-4 bg-[var(--color-neon-blue)] hover:bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(0,243,255,0.3)]">
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </button>
              <button className="w-full py-4 glass-panel-hover text-white font-bold rounded-xl flex items-center justify-center gap-2">
                <Download className="w-5 h-5" /> Buy Now for Instant Download
              </button>
            </div>

            {/* Meta details */}
            <div className="space-y-4 border-t border-white/10 pt-8">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Resolution</span>
                <span className="text-gray-200 font-medium">{wallpaper.resolution}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Format</span>
                <span className="text-gray-200 font-medium">{wallpaper.format}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Aspect Ratio</span>
                <span className="text-gray-200 font-medium">{wallpaper.aspectRatio}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8">
              <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {wallpaper.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs text-gray-300 bg-white/5 border border-white/10 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default WallpaperDetails;
