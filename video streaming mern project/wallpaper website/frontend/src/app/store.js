import {configureStore} from "@reduxjs/toolkit"
import authReducer from "../features/auth/authSlice.js"
import wallpaperReducer from "../features/wallpaper/wallpaperSlice.js"

export const store = configureStore({
  reducer:{
    auth : authReducer,
    wallpapers : wallpaperReducer
  }
});