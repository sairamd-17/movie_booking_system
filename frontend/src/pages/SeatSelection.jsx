import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getShowById } from '../services/api';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showData, setShowData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShowData();
  }, [showId]);

  const fetchShowData = async () => {
    try {
      const response = await getShowById(showId);
      setShowData(response.data.show);
    } catch (error) {
      console.error('Error fetching show:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSeats = () => {
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seatsPerRow = 10;
    const seats = [];
    
    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const seatNumber = `${row}${i}`;
        const price = row <= 'B' ? 250 : row <= 'D' ? 200 : 150;
        seats.push({
          seatNumber,
          price,
          isBooked: showData?.bookedSeats?.includes(seatNumber) || false
        });
      }
    });
    
    return seats;
  };

  const handleSeatClick = (seat) => {
    if (seat.isBooked) return;
    
    const isSelected = selectedSeats.some(s => s.seatNumber === seat.seatNumber);
    
    if (isSelected) {
      setSelectedSeats(selectedSeats.filter(s => s.seatNumber !== seat.seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleProceedToPayment = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    navigate('/payment', {
      state: {
        movieData: showData.movie,
        theatreData: showData.theatre,
        showData: showData,
        selectedSeats,
        totalAmount
      }
    });
  };

  if (loading) return <div className="text-white text-center py-20">Loading...</div>;
  if (!showData) return <div className="text-white text-center py-20">Show not found</div>;

  const seats = generateSeats();
  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="min-h-screen bg-dark py-8">
      <div className="max-w-4xl mx-auto px-4">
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
          <h1 className="text-3xl font-bold text-white mb-4">{showData.movie.title}</h1>
          <p className="text-gray-400">
            {showData.theatre.name} | {new Date(showData.date).toLocaleDateString()} | {showData.startTime}
          </p>
        </motion.div>

        <div className="bg-dark-light rounded-lg p-8 mb-6">
          {/* Screen */}
          <div className="bg-gray-700 h-2 rounded-full mx-auto w-3/4 mb-8">
            <p className="text-center text-gray-400 text-sm mt-2">Screen this way</p>
          </div>

          {/* Seats */}
          <div className="space-y-4">
            {['A', 'B', 'C', 'D', 'E'].map(row => (
              <div key={row} className="flex items-center justify-center space-x-2">
                <span className="text-gray-400 w-8 text-center font-semibold">{row}</span>
                <div className="flex space-x-2">
                  {Array.from({ length: 10 }, (_, i) => {
                    const seatNumber = `${row}${i + 1}`;
                    const seat = seats.find(s => s.seatNumber === seatNumber);
                    const isSelected = selectedSeats.some(s => s.seatNumber === seatNumber);
                    
                    return (
                      <motion.button
                        key={seatNumber}
                        whileHover={!seat.isBooked ? { scale: 1.1 } : {}}
                        whileTap={!seat.isBooked ? { scale: 0.9 } : {}}
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat.isBooked}
                        className={`w-8 h-8 rounded text-xs font-semibold transition ${
                          seat.isBooked
                            ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                            : isSelected
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-400 hover:bg-blue-400 text-white'
                        }`}
                      >
                        {i + 1}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-8 pt-8">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gray-400 rounded"></div>
              <span className="text-gray-300">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-500 rounded"></div>
              <span className="text-gray-300">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
              <span className="text-gray-300">Booked</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-dark p-4 rounded-lg mt-6">
            <h3 className="text-white font-semibold mb-2">Seat Pricing</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-gray-300">Premium (A-B): ₹250</div>
              <div className="text-gray-300">Gold (C-D): ₹200</div>
              <div className="text-gray-300">Silver (E): ₹150</div>
            </div>
          </div>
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
              onClick={handleProceedToPayment}
              className="w-full bg-primary hover:bg-secondary py-4 rounded-lg text-white font-semibold text-lg transition"
            >
              Proceed to Payment
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SeatSelection;