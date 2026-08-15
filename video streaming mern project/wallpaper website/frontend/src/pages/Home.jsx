import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchWallpapers } from "../features/wallpaper/wallpaperSlice.js";
import WallpaperCard from "../components/WallpaperCard.jsx";
import hero from "../assets/hero.png"

import "../styles/pages/Home.css"

function Home() {
  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.auth);
  const { wallpapers, loading, error } = useSelector(
    (state) => state.wallpapers
  );

  useEffect(() => {
    dispatch(fetchWallpapers(token));
  }, [dispatch, token]);

  return (
    <>
      <section className="hero-section">


        <div className="hero-content-upper">
          <div className="hero-content-upper-left">
            <img src={hero} className="hero-content-image" />
          </div>
          <div className="hero-content-upper-right">
            <h1>Premium Wallpapers for Every Screen.</h1>
            <p>Elevate your digital experience with stunning high-resolution wallpapers designed for every device. Browse exclusive collections, trending designs, and premium visuals that bring your screens to life.</p>
          </div>

        </div>

        </section>

        <section className="explore">

       

        <h1 className="explore-heading">Explore</h1>

        
          {loading && <div className="loading-error-container"><h3>Loading...</h3></div>}

          {error && <div className="loading-error-container"><h3>{error}</h3></div>}

        <div className="wallpaper-container">
          {wallpapers.map((wallpaper) => (
            <WallpaperCard
              key={wallpaper._id}
              wallpaper={wallpaper}
            />
          ))}
        </div>

        </section>

      
    </>
  );
}

export default Home;