import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import WallpaperDetails from "../pages/WallpaperDetails"
import Notfound from "../pages/Notfound"
import AdminDashboard from "../pages/AdminDashboard";
import { Navbar } from "../components/Navbar"


function AppRoutes() {
  return (<>

    <BrowserRouter>
    <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/wallpaper/:id" element={<WallpaperDetails />}></Route>
        <Route path="/admin" element={<AdminDashboard/>}></Route>
        <Route path="*" element={<Notfound />}></Route>
      </Routes>
    </BrowserRouter>

  </>)
}

export default AppRoutes;