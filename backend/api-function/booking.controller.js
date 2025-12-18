const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const Show = require('../models/Show');
const QRCode = require('qrcode');

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('movie')
      .populate('theatre')
      .populate('show')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const { movieId, theatreId, showId, seats, upiId, amount } = req.body;
    const userId = req.user.id;

    // Fetch show and check seat availability
    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ success: false, message: 'Show not found' });
    }

    // Extract seat numbers from seats array
    const selectedSeatNumbers = seats.map(seat => seat.seatNumber);
    
    // Check if any selected seat is already booked
    const alreadyBooked = selectedSeatNumbers.some(seatNumber => 
      show.bookedSeats.includes(seatNumber)
    );
    
    if (alreadyBooked) {
      return res.status(400).json({ 
        success: false, 
        message: 'One or more seats are already booked' 
      });
    }

    const bookingId = `BK${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 10000)}`;

    // Add seats to show's bookedSeats array
    show.bookedSeats.push(...selectedSeatNumbers);
    await show.save();

    // Create booking
    const booking = await Booking.create({
      user: userId,
      movie: movieId,
      theatre: theatreId,
      show: showId,
      seats,
      amount,
      upiId,
      paymentStatus: 'success',
      bookingId,
      status: 'confirmed'
    });

    // Create payment record
    await Payment.create({
      userId,
      bookingId: booking._id,
      amount,
      upiId,
      status: 'success',
      transactionId
    });

    // Generate QR code
    const qrData = {
      bookingId: booking.bookingId,
      movieTitle: req.body.movieTitle || 'Movie',
      seats: selectedSeatNumbers.join(', '),
      amount
    };
    
    const qrCode = await QRCode.toDataURL(JSON.stringify(qrData));
    booking.qrCode = qrCode;
    await booking.save();

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.confirmBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = 'confirmed';
    await booking.save();

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({ success: true, message: 'Booking cancelled' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.validateQR = async (req, res) => {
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