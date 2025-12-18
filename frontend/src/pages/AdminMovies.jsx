import { useState, useEffect } from 'react';
import { getAdminMovies, createMovie, updateMovie, deleteMovie } from '../services/api';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const AdminMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [movieForm, setMovieForm] = useState({
    title: '', director: '', genre: '', language: '', duration: '',
    rating: '', price: '', releaseDate: '', posterUrl: '', trailerUrl: '',
    cast: '', description: '', status: 'UPCOMING'
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data } = await getAdminMovies();
      setMovies(data.movies);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    const { title, director, genre, language, duration, rating, price, releaseDate, posterUrl, trailerUrl, description, status } = movieForm;

    if (!title.trim()) errors.title = 'Title is required';
    if (!director.trim()) errors.director = 'Director is required';
    if (!genre.trim()) errors.genre = 'Genre is required';
    if (!language.trim()) errors.language = 'Language is required';
    if (!duration || isNaN(duration) || Number(duration) <= 0) errors.duration = 'Valid duration is required';
    if (rating === '' || isNaN(rating) || Number(rating) < 0 || Number(rating) > 10) errors.rating = 'Rating must be between 0-10';
    if (!price || isNaN(price) || Number(price) <= 0) errors.price = 'Valid price is required';
    if (!releaseDate) errors.releaseDate = 'Release date is required';
    if (!posterUrl.trim()) errors.posterUrl = 'Poster URL is required';
    if (!trailerUrl.trim()) errors.trailerUrl = 'Trailer URL is required';
    if (!description.trim()) errors.description = 'Description is required';
    if (!status) errors.status = 'Status is required';

    // URL validation
    if (posterUrl && !posterUrl.match(/\.(jpeg|jpg|gif|png)$/)) {
      errors.posterUrl = 'Must be a valid image URL';
    }
    if (trailerUrl && !trailerUrl.includes('youtube.com')) {
      errors.trailerUrl = 'Must be a valid YouTube URL';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      if (editingMovie) {
        await updateMovie(editingMovie._id, movieForm);
      } else {
        await createMovie(movieForm);
      }
      setShowModal(false);
      setEditingMovie(null);
      resetForm();
      fetchMovies();
    } catch (error) {
      alert('Error saving movie: ' + error.response?.data?.message);
    }
  };

  const resetForm = () => {
    setMovieForm({
      title: '', director: '', genre: '', language: '', duration: '',
      rating: '', price: '', releaseDate: '', posterUrl: '', trailerUrl: '',
      cast: '', description: '', status: 'UPCOMING'
    });
    setFormErrors({});
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setMovieForm({
      title: movie.title,
      director: movie.director,
      genre: Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre,
      language: movie.language,
      duration: movie.duration.toString(),
      rating: movie.rating.toString(),
      price: movie.price.toString(),
      releaseDate: new Date(movie.releaseDate).toISOString().split('T')[0],
      posterUrl: movie.posterUrl,
      trailerUrl: movie.trailerUrl,
      cast: Array.isArray(movie.cast) ? movie.cast.join(', ') : movie.cast,
      description: movie.description,
      status: movie.status
    });
    setShowModal(true);
  };

  const handleDelete = async (movieId) => {
    if (!confirm('Are you sure you want to delete this movie?')) return;
    try {
      await deleteMovie(movieId);
      fetchMovies();
    } catch (error) {
      alert('Error deleting movie: ' + error.response?.data?.message);
    }
  };

  if (loading) return <div className="text-white text-center py-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-white">Movie Management</h1>
          <button
            onClick={() => {
              setEditingMovie(null);
              resetForm();
              setShowModal(true);
            }}
            className="bg-primary hover:bg-secondary px-6 py-3 rounded-lg text-white font-medium flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Movie</span>
          </button>
        </div>

        <div className="bg-dark-light rounded-lg p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left text-gray-400 py-3">Title</th>
                  <th className="text-left text-gray-400 py-3">Director</th>
                  <th className="text-left text-gray-400 py-3">Genre</th>
                  <th className="text-left text-gray-400 py-3">Language</th>
                  <th className="text-left text-gray-400 py-3">Rating</th>
                  <th className="text-left text-gray-400 py-3">Price</th>
                  <th className="text-left text-gray-400 py-3">Status</th>
                  <th className="text-left text-gray-400 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {movies.map((movie) => (
                  <tr key={movie._id} className="border-b border-gray-800">
                    <td className="py-3 text-white">{movie.title}</td>
                    <td className="py-3 text-white">{movie.director}</td>
                    <td className="py-3 text-white">{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</td>
                    <td className="py-3 text-white">{movie.language}</td>
                    <td className="py-3 text-white">{movie.rating}/10</td>
                    <td className="py-3 text-white">₹{movie.price}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        movie.status === 'NOW_SHOWING' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {movie.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(movie)}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(movie._id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Movie Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-light rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">
                  {editingMovie ? 'Edit Movie' : 'Add New Movie'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-2">Title *</label>
                    <input
                      type="text"
                      value={movieForm.title}
                      onChange={(e) => setMovieForm({...movieForm, title: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.title && <p className="text-red-500 text-sm mt-1">{formErrors.title}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Director *</label>
                    <input
                      type="text"
                      value={movieForm.director}
                      onChange={(e) => setMovieForm({...movieForm, director: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.director && <p className="text-red-500 text-sm mt-1">{formErrors.director}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Genre * (comma separated)</label>
                    <input
                      type="text"
                      value={movieForm.genre}
                      onChange={(e) => setMovieForm({...movieForm, genre: e.target.value})}
                      placeholder="Action, Drama, Thriller"
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.genre && <p className="text-red-500 text-sm mt-1">{formErrors.genre}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Language *</label>
                    <input
                      type="text"
                      value={movieForm.language}
                      onChange={(e) => setMovieForm({...movieForm, language: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.language && <p className="text-red-500 text-sm mt-1">{formErrors.language}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Duration (minutes) *</label>
                    <input
                      type="number"
                      value={movieForm.duration}
                      onChange={(e) => setMovieForm({...movieForm, duration: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.duration && <p className="text-red-500 text-sm mt-1">{formErrors.duration}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Rating (0-10) *</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={movieForm.rating}
                      onChange={(e) => setMovieForm({...movieForm, rating: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.rating && <p className="text-red-500 text-sm mt-1">{formErrors.rating}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Price *</label>
                    <input
                      type="number"
                      value={movieForm.price}
                      onChange={(e) => setMovieForm({...movieForm, price: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.price && <p className="text-red-500 text-sm mt-1">{formErrors.price}</p>}
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Release Date *</label>
                    <input
                      type="date"
                      value={movieForm.releaseDate}
                      onChange={(e) => setMovieForm({...movieForm, releaseDate: e.target.value})}
                      className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    {formErrors.releaseDate && <p className="text-red-500 text-sm mt-1">{formErrors.releaseDate}</p>}
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Poster Image URL *</label>
                  <input
                    type="url"
                    value={movieForm.posterUrl}
                    onChange={(e) => setMovieForm({...movieForm, posterUrl: e.target.value})}
                    className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  />
                  {formErrors.posterUrl && <p className="text-red-500 text-sm mt-1">{formErrors.posterUrl}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Trailer URL (YouTube) *</label>
                  <input
                    type="url"
                    value={movieForm.trailerUrl}
                    onChange={(e) => setMovieForm({...movieForm, trailerUrl: e.target.value})}
                    className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  />
                  {formErrors.trailerUrl && <p className="text-red-500 text-sm mt-1">{formErrors.trailerUrl}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Cast (comma separated)</label>
                  <input
                    type="text"
                    value={movieForm.cast}
                    onChange={(e) => setMovieForm({...movieForm, cast: e.target.value})}
                    placeholder="Actor 1, Actor 2, Actor 3"
                    className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Description *</label>
                  <textarea
                    value={movieForm.description}
                    onChange={(e) => setMovieForm({...movieForm, description: e.target.value})}
                    rows={3}
                    className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  />
                  {formErrors.description && <p className="text-red-500 text-sm mt-1">{formErrors.description}</p>}
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2">Status *</label>
                  <select
                    value={movieForm.status}
                    onChange={(e) => setMovieForm({...movieForm, status: e.target.value})}
                    className="w-full bg-dark border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-primary focus:outline-none"
                  >
                    <option value="UPCOMING">Upcoming</option>
                    <option value="NOW_SHOWING">Now Showing</option>
                  </select>
                  {formErrors.status && <p className="text-red-500 text-sm mt-1">{formErrors.status}</p>}
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded-lg text-white font-medium transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-secondary py-2 rounded-lg text-white font-medium transition"
                  >
                    {editingMovie ? 'Update Movie' : 'Add Movie'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMovies;