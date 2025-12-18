import { motion } from 'framer-motion';
import { Armchair } from 'lucide-react';

const SeatLayout = ({ screen, bookedSeats = [], selectedSeats = [], onSeatSelect }) => {
  const { seatLayout } = screen;
  const rows = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, seatLayout.rows).split('');

  const isSeatBooked = (row, col) => {
    const seatNumber = `${row}${col}`;
    return bookedSeats.some(seat => seat.seatNumber === seatNumber || (seat.row === row && seat.column === col));
  };

  const isSeatSelected = (row, col) => {
    const seatNumber = `${row}${col}`;
    return selectedSeats.some(seat => seat.seatNumber === seatNumber || (seat.row === row && seat.column === col));
  };

  const getSeatCategory = (row) => {
    const category = seatLayout.categories.find(cat => cat.rows.includes(row));
    return category || seatLayout.categories[0];
  };

  const handleSeatClick = (row, col) => {
    if (isSeatBooked(row, col)) return;

    const category = getSeatCategory(row);
    const seatNumber = `${row}${col}`;

    if (isSeatSelected(row, col)) {
      onSeatSelect(selectedSeats.filter(s => s.seatNumber !== seatNumber));
    } else {
      onSeatSelect([...selectedSeats, { row, column: col, seatNumber, category: category.name, price: category.price }]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-700 h-2 rounded-full mx-auto w-3/4 mb-8">
        <p className="text-center text-gray-400 text-sm mt-2">Screen this way</p>
      </div>

      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row} className="flex items-center justify-center space-x-2">
            <span className="text-gray-400 w-8 text-center font-semibold">{row}</span>
            <div className="flex space-x-2">
              {Array.from({ length: seatLayout.columns }, (_, i) => i + 1).map((col) => {
                const booked = isSeatBooked(row, col);
                const selected = isSeatSelected(row, col);

                return (
                  <motion.button
                    key={`${row}${col}`}
                    whileHover={!booked ? { scale: 1.2 } : {}}
                    whileTap={!booked ? { scale: 0.9 } : {}}
                    onClick={() => handleSeatClick(row, col)}
                    disabled={booked}
                    className={`w-8 h-8 rounded-t-lg transition-colors ${
                      booked
                        ? 'bg-gray-600 cursor-not-allowed'
                        : selected
                        ? 'bg-green-500'
                        : 'bg-gray-400 hover:bg-blue-400'
                    }`}
                  >
                    <Armchair className="w-4 h-4 mx-auto" />
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center space-x-8 pt-6">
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

      <div className="bg-dark-light p-4 rounded-lg">
        <h3 className="text-white font-semibold mb-2">Seat Categories</h3>
        {seatLayout.categories.map((cat) => (
          <div key={cat.name} className="flex justify-between text-gray-300 text-sm">
            <span>{cat.name} (Rows: {cat.rows.join(', ')})</span>
            <span>₹{cat.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeatLayout;
