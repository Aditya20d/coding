import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform duration-300">
      <img
        src={movie.posterUrl || 'https://via.placeholder.com/300x450?text=No+Poster'}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-1 truncate">{movie.title}</h3>
        <p className="text-gray-400 text-sm mb-2">{movie.year} • {movie.director}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="px-2 py-1 bg-gray-700 text-xs rounded uppercase">{movie.genre}</span>
          <Link
            to={`/movie/${movie._id}`}
            className="text-red-400 hover:text-red-300 text-sm font-medium"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
