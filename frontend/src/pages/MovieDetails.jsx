import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById, getMovieShows } from '../services/api';
import { useLocation } from '../context/LocationContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Clock, Calendar, Star, Play, X } from 'lucide-react';
import { PageLoader } from '../components/LoadingSkeleton';
import { RATINGS } from '../utils/constants';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { location } = useLocation();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieDetails();
    fetchShows();
  }, [id, selectedDate, location]);

  const fetchMovieDetails = async () => {
    try {
      const { data } = await getMovieById(id);
      setMovie(data.movie);
    } catch (error) {
      console.error('Error fetching movie:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShows = async () => {
    try {
      const { data } = await getMovieShows(id, {
        date: selectedDate
      });
      setShows(data.shows || []);
    } catch (error) {
      console.error('Error fetching shows:', error);
      setShows([]);
    }
  };

  const handleBooking = (showId) => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (movie.rating === 'A' && user.age < 18) {
      alert('You must be 18 or older to book this movie');
      return;
    }

    navigate(`/booking/${showId}`);
  };

  const getNext7Days = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const filterValidShows = (shows) => {
    const now = new Date();
    const selectedDateObj = new Date(selectedDate);
    
    return shows.filter(show => {
      // If selected date is not today, show all times
      if (selectedDateObj.toDateString() !== now.toDateString()) {
        return true;
      }
      
      // For today, filter out past showtimes
      const [hours, minutes] = show.startTime.split(':').map(Number);
      const showDateTime = new Date(
        selectedDateObj.getFullYear(),
        selectedDateObj.getMonth(),
        selectedDateObj.getDate(),
        hours,
        minutes
      );
      
      return showDateTime > now;
    });
  };

  if (loading) return <PageLoader />;
  if (!movie) return <div className="text-white text-center py-20">Movie not found</div>;

  return (
    <div className="min-h-screen bg-dark">
      <div
        className="relative h-[500px] bg-cover bg-center"
        style={{ backgroundImage: `url(${movie.posterUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end space-x-6"
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-48 h-72 object-cover rounded-lg shadow-2xl"
              />
              <div className="flex-1 pb-4">
                <h1 className="text-5xl font-bold text-white mb-4">{movie.title}</h1>
                <div className="flex items-center space-x-4 text-gray-300 mb-4">
                  <span className="bg-primary px-3 py-1 rounded text-white font-semibold">
                    {movie.rating}
                  </span>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 mr-2" />
                    <span>{movie.duration} min</span>
                  </div>
                  <span>{Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</span>
                  <span>{movie.language}</span>
                </div>
                {movie.trailerUrl && (
                  <button
                    onClick={() => setShowTrailer(true)}
                    className="flex items-center space-x-2 bg-white text-dark px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
                  >
                    <Play className="w-5 h-5" />
                    <span>Watch Trailer</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">About the Movie</h2>
              <p className="text-gray-300 leading-relaxed">{movie.description}</p>
              {movie.rating === 'A' && (
                <div className="mt-4 bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded">
                  <strong>Age Restriction:</strong> {RATINGS[movie.rating]}
                </div>
              )}
            </div>

            {movie.cast && movie.cast.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Cast</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {movie.cast.map((member, idx) => (
                    <div key={idx} className="text-center">
                      {member.image && (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-24 h-24 rounded-full mx-auto mb-2 object-cover"
                        />
                      )}
                      <p className="text-white font-medium">{member.name}</p>
                      <p className="text-gray-400 text-sm">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="bg-dark-light p-6 rounded-lg sticky top-20">
              <h2 className="text-2xl font-bold text-white mb-4">Book Tickets</h2>

              <div className="mb-6">
                <h3 className="text-white font-semibold mb-3">Select Date</h3>
                <div className="grid grid-cols-3 gap-2">
                  {getNext7Days().map((date) => {
                    const dateStr = date.toISOString().split('T')[0];
                    const isSelected = dateStr === selectedDate;
                    return (
                      <button
                        key={dateStr}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`p-3 rounded-lg text-center transition ${
                          isSelected
                            ? 'bg-primary text-white'
                            : 'bg-dark text-gray-300 hover:bg-gray-700'
                        }`}
                      >
                        <div className="text-xs">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className="font-semibold">{date.getDate()}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-white font-semibold mb-3">Available Shows</h3>
                {(() => {
                  const validShows = filterValidShows(shows);
                  const now = new Date();
                  const selectedDateObj = new Date(selectedDate);
                  const isToday = selectedDateObj.toDateString() === now.toDateString();
                  
                  if (validShows.length > 0) {
                    return (
                      <div className="space-y-4">
                        {Object.entries(
                          validShows.reduce((acc, show) => {
                            const theatreName = show.theatre.name;
                            if (!acc[theatreName]) acc[theatreName] = [];
                            acc[theatreName].push(show);
                            return acc;
                          }, {})
                        ).map(([theatreName, theatreShows]) => (
                          <div key={theatreName} className="border-b border-gray-700 pb-4">
                            <p className="text-white font-medium mb-2">{theatreName}</p>
                            <div className="flex flex-wrap gap-2">
                              {theatreShows.map((show) => (
                                <button
                                  key={show._id}
                                  onClick={() => handleBooking(show._id)}
                                  className="bg-dark border border-gray-600 hover:border-primary text-white px-4 py-2 rounded transition"
                                >
                                  {show.startTime}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  } else {
                    return (
                      <p className="text-gray-400">
                        {isToday && shows.length > 0 ? "No shows available for today" : "No shows available for selected date"}
                      </p>
                    );
                  }
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTrailer && movie.trailerUrl && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video">
              <iframe
                src={`${movie.trailerUrl}?autoplay=1`}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
