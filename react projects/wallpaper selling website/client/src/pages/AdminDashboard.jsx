import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon, Tag, DollarSign, Activity, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Cyberpunk');
  const [price, setPrice] = useState('4.99');
  const [file, setFile] = useState(null);
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isUploading, setIsUploading] = useState(false);

  // Simple protection check
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setStatus({ type: 'error', message: 'Please select an image file.' });
    
    setIsUploading(true);
    setStatus({ type: '', message: '' });

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('price', price);
      formData.append('image', file);

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`,
        },
      };

      // Ensure your backend handles /api/admin/wallpapers via multer & cloudinary
      await axios.post('/admin/wallpapers', formData, config);
      
      setStatus({ type: 'success', message: 'Wallpaper uploaded successfully!' });
      
      // Reset
      setTitle('');
      setDescription('');
      setPrice('4.99');
      setFile(null);
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to upload wallpaper.'
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex gap-8 flex-col md:flex-row">
      {/* Sidebar Stats */}
      <div className="w-full md:w-64 space-y-4">
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-400 text-sm font-medium">Total Sales</h3>
            <DollarSign className="w-4 h-4 text-green-400" />
          </div>
          <p className="text-3xl font-display font-bold text-white">$4,293.00</p>
          <span className="text-xs text-green-400 block mt-2">+12% this week</span>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-400 text-sm font-medium">Active Wallpapers</h3>
            <ImageIcon className="w-4 h-4 text-[var(--color-neon-blue)]" />
          </div>
          <p className="text-3xl font-display font-bold text-white">128</p>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-400 text-sm font-medium">System Status</h3>
            <Activity className="w-4 h-4 text-[var(--color-neon-purple)]" />
          </div>
          <p className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
          </p>
        </div>
      </div>

      {/* Main Upload Area */}
      <div className="flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
            <Upload className="w-6 h-6 text-[var(--color-neon-blue)]" /> Upload New Wallpaper
          </h2>

          {status.message && (
            <div className={`mb-6 p-4 border rounded-lg flex items-start gap-3 ${
              status.type === 'error' ? 'bg-red-500/10 border-red-500/50' : 'bg-green-500/10 border-green-500/50'
            }`}>
              {status.type === 'error' ? (
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              )}
              <p className={`text-sm ${status.type === 'error' ? 'text-red-200' : 'text-green-200'}`}>
                {status.message}
              </p>
            </div>
          )}

          <form onSubmit={handleUpload} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors"
                  placeholder="Neon Genesis Structure"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors appearance-none"
                  >
                    <option value="Cyberpunk">Cyberpunk</option>
                    <option value="Space">Space</option>
                    <option value="Abstract">Abstract</option>
                    <option value="Nature">Nature</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea 
                required
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors resize-none"
                placeholder="High-resolution, 8k, photorealistic depiction of..."
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Price ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">High-Res Image File</label>
                <div className="relative flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-14 border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-2">
                       <ImageIcon className="w-5 h-5 text-gray-400" />
                       <span className="text-sm text-gray-400">{file ? file.name : "Select PNG/JPG file"}</span>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                  </label>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isUploading}
              className="w-full py-4 mt-4 bg-[var(--color-neon-blue)] hover:bg-white text-black font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] disabled:opacity-70 flex justify-center items-center gap-2"
            >
               {isUploading ? <><Activity className="w-5 h-5 animate-spin"/> Processing...</> : <><Upload className="w-5 h-5"/> Publish to Marketplace</>}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
