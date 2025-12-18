import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate(`/movie/${movie._id}`)}
      className="cursor-pointer group"
    >
      <div className="relative overflow-hidden rounded-lg shadow-lg">
        <img
          src={movie.posterUrl || movie.poster || 'https://via.placeholder.com/300x450?text=No+Poster'}
          alt={movie.title}
          className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-0 p-4 w-full">
            <div className="flex items-center space-x-2 text-white text-sm">
              <span className="bg-primary px-2 py-1 rounded">{movie.rating}</span>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{movie.duration} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-white font-semibold text-lg truncate">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <p className="text-gray-400 text-sm">{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
          <span className="text-xs text-gray-500">{Array.isArray(movie.language) ? movie.language.join(', ') : movie.language}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
