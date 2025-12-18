import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket, QrCode } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/api/bookings');
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-8">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="text-center py-20">
            <Ticket className="w-24 h-24 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No bookings yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-dark-light rounded-lg p-6 flex items-start space-x-6"
              >
                <img
                  src={booking.movie.poster}
                  alt={booking.movie.title}
                  className="w-32 h-48 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">
                        {booking.movie.title}
                      </h2>
                      <div className="flex items-center space-x-4 text-gray-400">
                        <span className={`px-3 py-1 rounded text-sm font-semibold ${
                          booking.status === 'confirmed'
                            ? 'bg-green-500/20 text-green-500'
                            : booking.status === 'cancelled'
                            ? 'bg-red-500/20 text-red-500'
                            : 'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {booking.status.toUpperCase()}
                        </span>
                        <span>ID: {booking.bookingId}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-gray-500 text-sm">Theatre</p>
                      <p className="text-white font-medium">{booking.theatre.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Date & Time</p>
                      <p className="text-white font-medium">
                        {new Date(booking.show.date).toLocaleDateString()} | {booking.show.startTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Seats</p>
                      <p className="text-white font-medium">
                        {booking.seats.map(s => s.seatNumber).join(', ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Amount</p>
                      <p className="text-2xl font-bold text-primary">₹{booking.amount}</p>
                    </div>
                  </div>

                  {booking.qrCode && booking.status === 'confirmed' && (
                    <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                      <div>
                        <p className="text-gray-400 text-sm mb-2">QR Ticket</p>
                        <button className="bg-primary hover:bg-secondary px-4 py-2 rounded-lg text-white font-medium flex items-center space-x-2">
                          <QrCode className="w-4 h-4" />
                          <span>View QR Code</span>
                        </button>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <img src={booking.qrCode} alt="QR Code" className="w-20 h-20" />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;