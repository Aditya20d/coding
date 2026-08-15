import { useParams } from "react-router-dom";
import { fetchWallpaperById } from "../features/wallpaper/wallpaperSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

function WallpaperDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const token = useSelector((state) => state.auth.token);
  const { wallpaper, loading, error } = useSelector(
    (state) => state.wallpapers
  );

  useEffect(() => {
    dispatch(fetchWallpaperById({ id, token }));
  }, [dispatch, id, token]);

  if (loading) return <h3>Loading...</h3>;
  if (!wallpaper) return <h3>No wallpaper found</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <>
      <h1>Wallpaper details</h1>
      <img src={wallpaper.imageUrl} alt={wallpaper.title} width="250" />
      <h3>{wallpaper.title}</h3>
      <p>{wallpaper.description}</p>
      <p>₹{wallpaper.price}</p>
    </>
  );
}

export default WallpaperDetails;