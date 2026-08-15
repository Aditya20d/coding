import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] neon-glow animate-pulse"></div>
              <span className="font-display font-bold text-2xl tracking-wider text-white group-hover:text-gradient transition-all duration-300">
                AETHER
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/explore" className="text-gray-300 hover:text-white hover:text-gradient transition-all duration-300 text-sm tracking-widest uppercase font-medium">Explore</Link>
            <Link to="/categories" className="text-gray-300 hover:text-white hover:text-gradient transition-all duration-300 text-sm tracking-widest uppercase font-medium">Categories</Link>
            <Link to="/premium" className="text-gray-300 hover:text-white hover:text-gradient transition-all duration-300 text-sm tracking-widest uppercase font-medium">Premium</Link>
            
            <div className="flex items-center space-x-4 pl-4 border-l border-white/10">
              <Link to="/cart" className="text-gray-300 hover:text-[var(--color-neon-blue)] transition-colors duration-300">
                <ShoppingCart className="w-5 h-5" />
              </Link>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-[var(--color-neon-purple)]">{user.name}</span>
                  <button onClick={handleLogout} className="text-gray-300 hover:text-red-400 transition-colors duration-300">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-gray-300 hover:text-[var(--color-neon-purple)] transition-colors duration-300 flex items-center gap-1 text-sm font-medium">
                  <User className="w-4 h-4" /> Sign In
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-300 hover:text-white focus:outline-none">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-t border-white/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              <Link to="/explore" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">Explore</Link>
              <Link to="/categories" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">Categories</Link>
              <Link to="/premium" className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md">Premium</Link>
              <div className="pt-4 flex gap-4 border-t border-white/10">
                <button className="flex items-center gap-2 text-gray-300 hover:text-white">
                  <ShoppingCart className="w-5 h-5" /> Cart
                </button>
                <button className="flex items-center gap-2 text-gray-300 hover:text-white">
                  <User className="w-5 h-5" /> Profile
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
