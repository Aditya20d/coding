import express from "express";
import { registerUser , loginUser , getUsers } from "../controllers/authController.js";
import { protect } from "../middleware/authmiddleware.js";
import { admin } from "../middleware/adminMidddleware.js";


const router = express.Router();


router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/user",protect,admin,getUsers);


export default router;