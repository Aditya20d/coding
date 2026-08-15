import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter } from "react-router";
import { Routes, Route } from "react-router";

import Hero from "./pages/Hero";

function App() {
 

  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path="/" element={<Hero />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
