const mongoose = require('mongoose');

const wallpaperSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    url: { type: String, required: true }, // High-Res URL (served only after purchase if premium)
    thumbnailUrl: { type: String, required: true }, // Low-res/Watermarked URL
    resolution: { type: String, required: true, default: '4K' },
    price: { type: Number, required: true, default: 0 },
    category: { type: String, required: true },
    tags: [String],
    isPremium: { type: Boolean, required: true, default: true },
    format: { type: String, default: 'PNG' },
    aspectRatio: { type: String, default: '16:9' },
  },
  {
    timestamps: true,
  }
);

const Wallpaper = mongoose.model('Wallpaper', wallpaperSchema);

module.exports = Wallpaper;
