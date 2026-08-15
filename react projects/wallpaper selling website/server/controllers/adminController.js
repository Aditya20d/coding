const Wallpaper = require('../models/Wallpaper');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'mock_cloud', 
  api_key: process.env.CLOUDINARY_API_KEY || 'mock_key', 
  api_secret: process.env.CLOUDINARY_API_SECRET || 'mock_secret' 
});

// @desc    Upload wallpaper
// @route   POST /api/admin/wallpapers
// @access  Private/Admin
const uploadWallpaper = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;
    let imageUrl = 'https://res.cloudinary.com/demo/image/upload/sample.jpg'; // Mock url
    
    // If a file is uploaded, push it to cloudinary
    if (req.file) {
      // In a real app with valid credentials, this will upload to cloudinary
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'aether_wallpapers',
        });
        imageUrl = result.secure_url;
        // Clean up temp local file
        fs.unlinkSync(req.file.path);
      } catch (uploadError) {
        console.warn('Cloudinary upload failed (likely mocked creds), using fallback image URL.');
        // If we fail, maybe because credentials aren't set, just use a dummy URL for the demo.
      }
    }

    const wallpaper = await Wallpaper.create({
      title,
      description,
      category,
      price: Number(price),
      url: imageUrl, // Full resolution mock
      thumbnailUrl: imageUrl, // Same for now
      tags: [category, 'Premium'],
      isPremium: true
    });

    res.status(201).json(wallpaper);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error uploading wallpaper' });
  }
};

module.exports = { uploadWallpaper };
