import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await api.get(`/${id}`);
        setMovie(response.data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!movie) return <div className="text-center mt-10">Movie not found</div>;

  return (
    <div className="max-w-4xl mx-auto bg-gray-800 rounded-lg overflow-hidden shadow-xl">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img
            className="h-full w-full object-cover md:w-96"
            src={movie.posterUrl || 'https://via.placeholder.com/400x600'}
            alt={movie.title}
          />
        </div>
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-red-500 font-semibold">{movie.genre}</div>
          <h1 className="mt-1 text-4xl font-bold text-white lh-tight">{movie.title}</h1>
          <p className="mt-2 text-gray-400">Directed by {movie.director} • {movie.year}</p>

          <div className="mt-6">
            <h3 className="text-lg font-medium text-white">Plot</h3>
            <p className="mt-2 text-gray-300">{movie.plot}</p>
          </div>

          <div className="mt-6 flex items-center">
            <span className="text-yellow-500 text-xl">★</span>
            <span className="ml-2 text-white font-bold text-lg">{movie.rating}/10</span>
          </div>

          <div className="mt-8">
            <Link
              to="/"
              className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
            >
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
