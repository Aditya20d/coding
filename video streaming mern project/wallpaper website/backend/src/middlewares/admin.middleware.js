import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

export const adminOnly = asyncHandler(
  async (req, res, next) => {

    console.log(req.user)

    if (req.user.role !== "admin") {
      throw new ApiError(
        403,
        "Admin access required"
      );
    }

    next();

  }
);