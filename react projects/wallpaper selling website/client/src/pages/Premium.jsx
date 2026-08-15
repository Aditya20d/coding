import { Star } from 'lucide-react';

const Premium = () => {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen text-center flex flex-col items-center justify-center">
      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[var(--color-neon-purple)] to-[var(--color-neon-blue)] flex items-center justify-center mb-6 neon-glow">
        <Star className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-5xl font-display font-bold text-white mb-4">Premium Collection</h1>
      <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
        Exclusive, handcrafted 8K resolution drops meant for true connoisseurs of digital art.
      </p>
      
      <div className="glass-panel p-8 rounded-xl border border-[var(--color-neon-purple)]/30 max-w-md w-full animate-pulse">
        <p className="text-gray-300 font-medium tracking-widest uppercase">Coming Soon</p>
      </div>
    </div>
  );
};

export default Premium;
