import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import uploadOnCloudinary from "../utils/cloudinaryUpload.js";

export const uploadImage = asyncHandler(
  async (req, res) => {

    if (!req.file) {

      throw new ApiError(
        400,
        "Please upload an image"
      );

    }

    const uploadedImage =
      await uploadOnCloudinary(
        req.file.path
      );

    res.status(200).json({

      success: true,

      imageUrl:
        uploadedImage.secure_url,

      publicId:
        uploadedImage.public_id

    });

  }
);