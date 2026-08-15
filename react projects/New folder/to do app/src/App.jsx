import { useState , useEffect } from 'react'
import {ThemeProvider} from "./context/themeContext"
import './App.css'


import Comp from "./components/Comp"

function App() {

  function getTheme(){
    const currentTheme = localStorage.getItem("theme");

    if(currentTheme){
      return currentTheme;
    }

    return window.matchMedia(
      ("prefers-color-scheme : dark")
    ).matches ? "dark" : "light"
  };

  const [theme , setTheme] = useState(getTheme);

  useEffect(()=>{
    document.documentElement.classList.remove("dark" , "light");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme" , theme);
  },[theme])


  


  return (
    <>
    <ThemeProvider value = {{theme , setTheme}}>
      <Comp></Comp>

    </ThemeProvider>

      
    </>
  )
}

export default App
