import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createBooking } from '../services/api';
import { motion } from 'framer-motion';
import { Smartphone, Clock, MapPin, Calendar } from 'lucide-react';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [error, setError] = useState('');

  const { movieData, theatreData, showData, selectedSeats, totalAmount } = location.state || {};

  useEffect(() => {
    if (!movieData || !selectedSeats) {
      navigate('/');
    }
  }, [movieData, selectedSeats, navigate]);

  const validateUPI = (upi) => {
    return upi.trim() !== '' && upi.includes('@');
  };

  const handlePayment = async () => {
    setError('');
    
    if (!validateUPI(upiId)) {
      setError('Please enter a valid UPI ID');
      return;
    }

    setLoading(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create booking with payment
      const bookingResponse = await createBooking({
        movieId: movieData._id,
        theatreId: theatreData._id,
        showId: showData._id,
        seats: selectedSeats,
        upiId: upiId,
        amount: totalAmount
      });

      // Navigate to success page
      navigate('/booking-success', {
        state: {
          booking: bookingResponse.data.booking,
          movieData,
          theatreData,
          showData,
          selectedSeats,
          totalAmount,
          upiId
        }
      });
    } catch (error) {
      setError(error.response?.data?.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  if (!movieData) return null;

  return (
    <div className="min-h-screen bg-dark py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-light rounded-lg p-8"
        >
          <h1 className="text-3xl font-bold text-white mb-8">Payment</h1>

          {/* Movie Details */}
          <div className="bg-dark rounded-lg p-6 mb-6">
            <div className="flex items-start space-x-4">
              <img
                src={movieData.poster}
                alt={movieData.title}
                className="w-20 h-28 object-cover rounded"
              />
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-2">{movieData.title}</h2>
                <div className="space-y-1 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{theatreData.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(showData.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{showData.startTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="bg-dark rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">Booking Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-gray-300">
                <span>Seats:</span>
                <span>{selectedSeats.map(s => s.seatNumber).join(', ')}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Tickets:</span>
                <span>{selectedSeats.length} × ₹{selectedSeats[0]?.price}</span>
              </div>
              <div className="border-t border-gray-700 pt-2 mt-4">
                <div className="flex justify-between text-xl font-bold text-white">
                  <span>Total Amount:</span>
                  <span className="text-primary">₹{totalAmount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* UPI Payment Section */}
          <div className="bg-dark rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">UPI Payment</h3>
            <div className="flex items-center space-x-3 p-4 border border-primary rounded-lg mb-4">
              <Smartphone className="w-6 h-6 text-primary" />
              <div>
                <p className="text-white font-medium">UPI Payment</p>
                <p className="text-gray-400 text-sm">Pay using your UPI ID</p>
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-white font-medium mb-2">UPI ID</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@upi"
                className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-red-500 focus:outline-none"
                required
              />
              {error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </div>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            disabled={loading || !validateUPI(upiId)}
            className="w-full bg-primary hover:bg-secondary py-4 rounded-lg text-white font-semibold text-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing payment...' : `Pay & Book Ticket`}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;