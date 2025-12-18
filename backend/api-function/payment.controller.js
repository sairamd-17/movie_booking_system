const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Show = require('../models/Show');
const QRCode = require('qrcode');

exports.createOrder = async (req, res) => {
  try {
    const { movieId, theatreId, showId, seats } = req.body;
    const userId = req.user.id;

    // Validate seat availability
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ success: false, message: 'Show not found' });
    }

    const bookedSeats = show.bookedSeats || [];
    const requestedSeats = seats.map(s => s.seatNumber);
    const conflict = requestedSeats.some(seat => bookedSeats.includes(seat));

    if (conflict) {
      return res.status(400).json({ success: false, message: 'Some seats are already booked' });
    }

    // Calculate amount
    const amount = seats.reduce((total, seat) => total + seat.price, 0);

    // Create booking (pending)
    const bookingId = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const booking = await Booking.create({
      user: userId,
      movie: movieId,
      theatre: theatreId,
      show: showId,
      seats,
      amount,
      bookingId,
      status: 'pending'
    });

    // Create payment order
    const transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 10000)}`;
    const payment = await Payment.create({
      userId,
      bookingId: booking._id,
      amount,
      transactionId,
      status: 'created'
    });

    res.status(201).json({
      success: true,
      orderId: payment._id,
      transactionId,
      amount,
      bookingId: booking._id
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { orderId, transactionId } = req.body;

    const payment = await Payment.findById(orderId);
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    // Simulate payment verification (always success)
    payment.status = 'success';
    await payment.save();

    // Finalize booking
    const booking = await Booking.findById(payment.bookingId)
      .populate('movie')
      .populate('theatre')
      .populate('show');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Lock seats permanently
    const show = await Show.findById(booking.show._id);
    const newBookedSeats = [...(show.bookedSeats || []), ...booking.seats.map(s => s.seatNumber)];
    show.bookedSeats = newBookedSeats;
    await show.save();

    // Generate QR code
    const qrData = JSON.stringify({
      bookingId: booking.bookingId,
      movie: booking.movie.title,
      theatre: booking.theatre.name,
      seats: booking.seats.map(s => s.seatNumber),
      amount: booking.amount
    });
    
    const qrCode = await QRCode.toDataURL(qrData);
    
    // Confirm booking
    booking.status = 'confirmed';
    booking.qrCode = qrCode;
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Payment verified and booking confirmed',
      booking: {
        id: booking._id,
        bookingId: booking.bookingId,
        qrCode: booking.qrCode,
        status: booking.status
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.verifyQR = async (req, res) => {
  try {
    const { qrData } = req.body;
    
    const parsedData = JSON.parse(qrData);
    const booking = await Booking.findOne({ bookingId: parsedData.bookingId });
    
    if (!booking || booking.status !== 'confirmed') {
      return res.status(400).json({ success: false, message: 'Invalid QR code' });
    }

    res.status(200).json({
      success: true,
      message: 'QR code verified',
      booking: parsedData
    });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Invalid QR code format' });
  }
};