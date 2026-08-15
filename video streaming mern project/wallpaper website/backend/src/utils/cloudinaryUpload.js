import cloudinary from "../config/cloudinary.js";

const uploadOnCloudinary =
  async (localFilePath) => {

    try {

      const response =
        await cloudinary.uploader.upload(
          localFilePath,
          {
            folder: "wallpapers"
          }
        );

      return response;

    } catch (error) {

      throw error;

    }

  };

export default uploadOnCloudinary;