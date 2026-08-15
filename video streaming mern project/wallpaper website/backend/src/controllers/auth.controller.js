import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = asyncHandler(
  async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new ApiError(
        400,
        "All fields are required"
      );
    }

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      throw new ApiError(
        409,
        "User already exists"
      );
    }

    const salt =
      await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    const createdUser =
      await User.create({
        name,
        email,
        password: hashedPassword
      });


    const token = generateToken(createdUser._id)

    createdUser.password = undefined;

    res.status(201).json({
      success: true,
      token,
      data: createdUser
    });

  }
);




export const userLogin = asyncHandler(
  async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(
        400,
        "Email and password are required"
      );
    }

    const user =
      await User.findOne({ email });

    if (!user) {
      throw new ApiError(
        404,
        "User does not exist"
      );
    }

    const passwordMatched =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatched) {
      throw new ApiError(
        401,
        "Invalid credentials"
      );
    }

    const token = generateToken(user._id)

    user.password = undefined;

    res.status(200).json({
      success: true,
      token,
      data: user
    });

  }
);