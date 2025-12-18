import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { getMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import { MovieCardSkeleton } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { GENRES, LANGUAGES } from '../utils/constants';

const Home = () => {
  const navigate = useNavigate();
  const { location } = useLocation();
  const { user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: 'NOW_SHOWING',
    search: '',
    genre: '',
    language: location.language || ''
  });

  // Role-based routing protection
  useEffect(() => {
    console.log('User:', user);
    if (user && user.role === 'ADMIN') {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchMovies();
  }, [filters, location]);

  const fetchMovies = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        ...filters
      };
      console.log('Fetching movies with params:', params);
      const { data } = await getMovies(params);
      console.log('Movies response:', data);
      console.log('Movies count:', data.movies?.length || 0);
      setMovies(data.movies || []);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setError('Failed to load movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            {location.district ? `Movies in ${location.district}` : 'All Movies'}
          </h1>
          <p className="text-gray-400">Book your favorite movies now</p>
        </motion.div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[300px]">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search movies..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full bg-dark-light border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary"
              />
            </div>

            <select
              value={filters.genre}
              onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
              className="bg-dark-light border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            >
              <option value="">All Genres</option>
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>

            <select
              value={filters.language}
              onChange={(e) => setFilters({ ...filters, language: e.target.value })}
              className="bg-dark-light border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            >
              <option value="">All Languages</option>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setFilters({ ...filters, status: 'NOW_SHOWING' })}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filters.status === 'NOW_SHOWING'
                  ? 'bg-primary text-white'
                  : 'bg-dark-light text-gray-400 hover:text-white'
              }`}
            >
              Now Showing
            </button>
            <button
              onClick={() => setFilters({ ...filters, status: 'UPCOMING' })}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filters.status === 'UPCOMING'
                  ? 'bg-primary text-white'
                  : 'bg-dark-light text-gray-400 hover:text-white'
              }`}
            >
              Coming Soon
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-400 text-lg">{error}</p>
            <button 
              onClick={fetchMovies}
              className="mt-4 bg-primary hover:bg-secondary px-6 py-2 rounded-lg text-white font-medium transition"
            >
              Try Again
            </button>
          </div>
        ) : movies.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No movies available</p>
            <button 
              onClick={fetchMovies}
              className="mt-4 bg-primary hover:bg-secondary px-6 py-2 rounded-lg text-white font-medium transition"
            >
              Refresh
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
