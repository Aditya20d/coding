import { Link } from "react-router-dom";
import "../styles/components/WallpaperCard.css";

function WallpaperCard({ wallpaper }) {
  return (
    <div className="wallpaper-card">
      <Link
        to={`/wallpaper/${wallpaper._id}`}
        className="wallpaper-card__link"
      >
        <img
          src={wallpaper.imageUrl}
          alt={wallpaper.title}
          className="wallpaper-card__image"
        />

        <div className="wallpaper-card__content">
          <h3 className="wallpaper-card__title">
            {wallpaper.title}
          </h3>

          <p className="wallpaper-card__description">
            {wallpaper.description}
          </p>

          <p className="wallpaper-card__price">
            ₹{wallpaper.price}
          </p>
        </div>
      </Link>
    </div>
  );
}

export default WallpaperCard;
