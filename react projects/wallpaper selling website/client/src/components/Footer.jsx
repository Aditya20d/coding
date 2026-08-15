import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-dark-bg)] border-t border-white/10 pt-16 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[var(--color-neon-blue)] to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-gray-400">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4 group">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] neon-glow"></div>
            <span className="font-display font-bold text-xl tracking-wider text-white group-hover:text-gradient transition-all">AETHER</span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-500">
            Premium AI-generated wallpapers for the visionary. Elevate your digital space with exclusive, high-resolution art.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-medium mb-4 uppercase tracking-widest text-sm">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/explore" className="hover:text-[var(--color-neon-blue)] transition-colors">All Wallpapers</Link></li>
            <li><Link to="/categories" className="hover:text-[var(--color-neon-blue)] transition-colors">Categories</Link></li>
            <li><Link to="/premium" className="hover:text-[var(--color-neon-blue)] transition-colors">Premium Collection</Link></li>
            <li><Link to="/trending" className="hover:text-[var(--color-neon-blue)] transition-colors">Trending Now</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4 uppercase tracking-widest text-sm">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/faq" className="hover:text-[var(--color-neon-purple)] transition-colors">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--color-neon-purple)] transition-colors">Contact Us</Link></li>
            <li><Link to="/terms" className="hover:text-[var(--color-neon-purple)] transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="hover:text-[var(--color-neon-purple)] transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-medium mb-4 uppercase tracking-widest text-sm">Stay Updated</h4>
          <p className="text-sm text-gray-500 mb-4">Get notified about new premium drops.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-white/5 border border-white/10 rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors text-white placeholder-gray-600 text-sm"
            />
            <button className="bg-[var(--color-neon-blue)] text-black px-4 py-2 rounded-r-md font-medium text-sm hover:bg-white transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>&copy; {new Date().getFullYear()} Aether Wallpapers. All rights reserved.</p>
        <div className="mt-4 md:mt-0 space-x-4">
          <Link to="#" className="hover:text-white transition-colors">Twitter</Link>
          <Link to="#" className="hover:text-white transition-colors">Instagram</Link>
          <Link to="#" className="hover:text-white transition-colors">Discord</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
