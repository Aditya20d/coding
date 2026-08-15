import mongoose from "mongoose";

const wallpaperSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    imageUrl: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      default: 0
    },

    category: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Wallpaper = mongoose.model(
  "Wallpaper",
  wallpaperSchema
);

export default Wallpaper;