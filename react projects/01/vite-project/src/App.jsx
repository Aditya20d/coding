import Nav from "./components/Nav"
import { BrowserRouter, Route, Routes } from "react-router"
import backgroundColor from "./assets/Group 4.png"
import backgroundImage from "./assets/backgroundImage.png"
export default function App() {
  return (
    <>
      <BrowserRouter>
        <div className="bg-black min-h-screen min-w-screen px-20">
          <Nav></Nav>
          <section className="relative  h-screen overflow-hidden">

            {/* Background Image 1 */}
            <img
              src={backgroundColor}
              className="absolute bottom-0 z-0 pointer-events-none"
              alt=""
            />

            {/* Background Image 2 */}
            <img
              src={backgroundImage}
              className="absolute bottom-0 z-10 pointer-events-none"
              alt=""
            />

            {/* Main Hero Content */}
            <div className="relative z-10">
              <div className="text-white flex  flex-col justify-center items-center pb-30  h-screen">
                <h1>A Fast Blockchain</h1>
                <h1>Scalable AI.</h1>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil veniam aperiam accusamus. Magni vel debitis blanditiis laudantium veritatis eligendi et quos quisquam autem mollitia similique cum, quaerat quod voluptate corrupti enim dolor vitae totam!</p>
              </div>
            </div>

          </section>


        </div>


      </BrowserRouter>

    </>
  )
}