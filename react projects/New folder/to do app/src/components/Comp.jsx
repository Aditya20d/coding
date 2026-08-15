import {useTheme}  from "../context/themeContext"
 export default function Comp(){

  const {theme , setTheme} = useTheme();
  console.log(theme)

  function toggle(){
    setTheme((prev)=>prev === "light" ? "dark" : "light");
  }

  return(
    <>
    <div className="h-screen w-full flex items-center justify-center bg-amber-200 dark:bg-black">
      <button onClick={toggle} className="h-10 w-10 bg-black dark:bg-white">{theme==="light" ? "darkmode" : "lightmode"}</button>
    </div>
    </>
  )
}

