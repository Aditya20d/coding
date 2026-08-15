import express from "express";
import cors from "cors"
import errorHandler from "./middlewares/error.middleware.js"

import wallpaperRoutes from "./routes/wallpaper.route.js"
import authRoutes from "./routes/auth.route.js"

const app = express();

app.use(cors());
app.use(express.json())



app.use("/api/wallpapers",wallpaperRoutes)
app.use("/api/auth",authRoutes)

app.use(errorHandler)
export default app;
