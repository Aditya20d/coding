import express from "express";
import {Router} from "express";
import { registerUser } from "../controllers/authConteoller.js";

const router = Router();

router.post("/register",registerUser)

export default router;