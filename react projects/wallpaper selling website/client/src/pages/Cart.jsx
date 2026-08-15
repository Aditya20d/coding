import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Trash2 } from 'lucide-react';

const Cart = () => {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl font-display font-bold text-white mb-8 flex items-center gap-3">
        <ShoppingCart className="w-8 h-8 text-[var(--color-neon-blue)]" /> Your Cart
      </h1>
      
      <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center border border-white/5">
        <ShoppingCart className="w-16 h-16 text-gray-600 mb-6" />
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-400 max-w-md mx-auto mb-8">
          Looks like you haven't added any premium wallpapers to your cart yet. Discover your next aesthetic masterpiece.
        </p>
        <Link 
          to="/explore" 
          className="px-8 py-3 bg-[var(--color-neon-blue)] hover:bg-white text-black font-bold rounded-lg transition-all shadow-[0_0_15px_rgba(0,243,255,0.3)] flex items-center gap-2"
        >
          Explore Collection <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default Cart;
