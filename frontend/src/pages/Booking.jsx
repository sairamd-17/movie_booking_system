import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createBooking, getShowById } from '../services/api';
import SeatLayout from '../components/SeatLayout';
import { PageLoader } from '../components/LoadingSkeleton';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const Booking = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchShowDetails();
  }, [showId]);

  const fetchShowDetails = async () => {
    try {
      const { data } = await getShowById(showId);
      setShow(data.show);
    } catch (error) {
      console.error('Error fetching show:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    setBooking(true);
    try {
      const { data } = await createBooking({
        showId,
        seats: selectedSeats
      });
      navigate(`/payment/${data.booking._id}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!show) return <div className="text-white text-center py-20">Show not found</div>;

  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-light rounded-lg p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">{show.movie.title}</h1>
              <p className="text-gray-400 mt-2">
                {show.theatre.name} - {show.screen.name} | {show.language}
              </p>
              <p className="text-gray-400">
                {new Date(show.date).toLocaleDateString()} | {show.startTime}
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-400">Selected Seats</p>
              <p className="text-2xl font-bold text-white">{selectedSeats.length}</p>
            </div>
          </div>
        </motion.div>

        <div className="bg-dark-light rounded-lg p-8 mb-6">
          <SeatLayout
            screen={show.screen}
            bookedSeats={show.bookedSeats}
            selectedSeats={selectedSeats}
            onSeatSelect={setSelectedSeats}
          />
        </div>

        {selectedSeats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-dark-light rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-400">Selected Seats:</p>
                <p className="text-white font-semibold">
                  {selectedSeats.map(s => s.seatNumber).join(', ')}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400">Total Amount</p>
                <p className="text-3xl font-bold text-primary">₹{totalAmount}</p>
              </div>
            </div>
            <button
              onClick={handleBooking}
              disabled={booking}
              className="w-full bg-primary hover:bg-secondary py-4 rounded-lg text-white font-semibold text-lg transition disabled:opacity-50"
            >
              {booking ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Booking;
