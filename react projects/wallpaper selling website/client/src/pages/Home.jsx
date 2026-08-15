import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-neon-purple)] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--color-neon-blue)] rounded-full mix-blend-screen filter blur-[128px] opacity-20" style={{ animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-[var(--color-neon-blue)]/30 border">
              <Zap className="w-4 h-4 text-[var(--color-neon-blue)]" />
              <span className="text-sm font-medium tracking-wide text-gray-300 uppercase">Next-Gen AI Generated Art</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-8 leading-tight">
              Elevate Your <br />
              <span className="text-gradient neon-glow">Digital Space</span>
            </h1>
            
            <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
              Discover exclusive, highly-detailed AI wallpapers crafted for ultimate aesthetics. Pure visual luxury for your devices.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                to="/explore" 
                className="group relative px-8 py-4 bg-white text-black font-semibold rounded-lg overflow-hidden transition-all hover:scale-105"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <span className="relative flex items-center gap-2">
                  Explore Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              
              <Link 
                to="/premium" 
                className="px-8 py-4 glass-panel-hover text-white font-semibold rounded-lg flex items-center gap-2 transition-all hover:scale-105"
              >
                <Star className="w-5 h-5 text-[var(--color-neon-purple)]" /> View Premium
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Showcase */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">Trending Now</h2>
            <p className="text-gray-400">The most downloaded masterpieces this week.</p>
          </div>
          <Link to="/explore" className="hidden sm:flex items-center gap-2 text-[var(--color-neon-blue)] hover:text-white transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <motion.div 
              key={item}
              whileHover={{ y: -10 }}
              className="glass-panel-hover rounded-xl overflow-hidden group cursor-pointer"
            >
              <div className="aspect-[4/5] bg-gray-800 relative overflow-hidden">
                {/* Image Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-110 transition-transform duration-500"></div>
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex justify-between items-center w-full">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Cyber Cityscape {item}</h3>
                      <p className="text-sm text-gray-300">4K Ultra HD</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30">
                      <span className="text-white font-bold">$4.99</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
