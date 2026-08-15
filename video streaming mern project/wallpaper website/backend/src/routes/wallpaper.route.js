import express from "express";

import {
  getWallpapers,
  getWallpaperById,
  createWallpaper,
  updateWallpaper,
  deleteWallpaper
} from "../controllers/wallpaper.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/admin.middleware.js";

import upload from "../middlewares/upload.middleware.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

router.route("/")
  .get(protect, getWallpapers)
  .post(protect, adminOnly, upload.single("wallpaper"), createWallpaper);

router.route("/:id")
  .get(protect, getWallpaperById)
  .patch(protect, adminOnly, updateWallpaper)
  .delete(protect, adminOnly, deleteWallpaper);

export default router;