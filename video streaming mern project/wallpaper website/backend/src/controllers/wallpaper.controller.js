import Wallpaper from "../models/wallpaper.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";
import uploadOnCloudinary from "../utils/cloudinaryUpload.js";



// GET ALL WALLPAPERS

export const getWallpapers = asyncHandler(async (req, res) => {

  const { search, category, sort, page = 1, limit = 10 } = req.query;

  const filter = {};

  if (search) {

    filter.title = {
      $regex: search,
      $options: "i"
    }
  }

  if (category) {
    filter.category = category;
  }

  let query =  Wallpaper.find(filter);

  if (sort) {
    query = query.sort(sort)
  }

  const skip =
    (page - 1) * limit;

  query = query
    .skip(skip)
    .limit(Number(limit));


  const wallpapers = await query;

  res.status(200).json({
    success: true,
    count: wallpapers.length,
    data: wallpapers
  });
  

});


// GET SINGLE WALLPAPER

export const getWallpaperById = asyncHandler(async (req, res) => {

  const wallpaper = await Wallpaper.findById(req.params.id);

  if (!wallpaper) {
    throw new ApiError(404, "Wallpaper not found");
  }

  res.status(200).json({
    success: true,
    data: wallpaper
  });

});


// CREATE WALLPAPER

export const createWallpaper = asyncHandler(async (req, res) => {

  if (!req.file) {
    throw new ApiError(400, "Please upload a wallpaper image");
  }

  const uploadedImage = await uploadOnCloudinary(req.file.path);

  const wallpaperData = {
    ...req.body,
    imageUrl: uploadedImage.secure_url
  };

  const wallpaper = await Wallpaper.create(wallpaperData);

  res.status(201).json({
    success: true,
    data: wallpaper
  });

});


// UPDATE WALLPAPER

export const updateWallpaper = asyncHandler(async (req, res) => {

  const wallpaper = await Wallpaper.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  if (!wallpaper) {
    throw new ApiError(404, "Wallpaper not found");
  }

  res.status(200).json({
    success: true,
    data: wallpaper
  });

});


// DELETE WALLPAPER

export const deleteWallpaper = asyncHandler(async (req, res) => {

  const wallpaper = await Wallpaper.findById(req.params.id);

  if (!wallpaper) {
    throw new ApiError(404, "Wallpaper not found");
  }

  await wallpaper.deleteOne();

  res.status(200).json({
    success: true,
    message: "Wallpaper deleted successfully"
  });

});