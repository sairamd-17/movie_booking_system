import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Home, Calendar, MapPin, Clock } from 'lucide-react';

const BookingSuccess = () => {
  const location = useLocation();
  const { booking, movieData, theatreData, showData, selectedSeats, totalAmount, upiId } = location.state || {};

  if (!booking) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl">Booking not found</p>
          <Link to="/" className="text-primary hover:underline mt-4 inline-block">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-dark-light rounded-lg p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
        </motion.div>

        <h1 className="text-4xl font-bold text-white mb-4">Booking Confirmed!</h1>
        <p className="text-gray-400 mb-8">Your tickets have been booked successfully</p>

        {/* Booking Details */}
        <div className="bg-dark rounded-lg p-6 mb-8 text-left">
          <div className="grid grid-cols-2 gap-4 text-gray-300">
            <div>
              <p className="text-sm text-gray-500">Booking ID</p>
              <p className="font-semibold text-white">{booking.bookingId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Movie</p>
              <p className="font-semibold text-white">{movieData.title}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Theatre</p>
              <p className="font-semibold text-white">{theatreData.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date & Time</p>
              <p className="font-semibold text-white">
                {new Date(showData.date).toLocaleDateString()} | {showData.startTime}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Seats</p>
              <p className="font-semibold text-white">
                {selectedSeats.map(s => s.seatNumber).join(', ')}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-2xl font-bold text-primary">₹{totalAmount}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">UPI ID</p>
              <p className="font-semibold text-white">{upiId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-semibold text-green-500 flex items-center">
                <CheckCircle className="w-4 h-4 mr-1" />
                Payment Successful
              </p>
            </div>
          </div>
        </div>

        {/* QR Code */}
        {booking.qrCode && (
          <div className="mb-8">
            <p className="text-gray-400 mb-4">Show this QR code at the theatre</p>
            <div className="bg-white p-4 rounded-lg inline-block">
              <img src={booking.qrCode} alt="QR Code" className="w-48 h-48" />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Link
            to="/my-bookings"
            className="flex-1 bg-dark hover:bg-gray-800 py-3 rounded-lg text-white font-semibold transition"
          >
            View All Bookings
          </Link>
          <Link
            to="/"
            className="flex-1 bg-primary hover:bg-secondary py-3 rounded-lg text-white font-semibold transition flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingSuccess;