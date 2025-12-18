require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db-connect/mongo');
const Show = require('./models/Show');
const Booking = require('./models/Booking');
const Payment = require('./models/Payment');
const User = require('./models/User');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const QRCode = require('qrcode');

const testPaymentFlow = async () => {
  try {
    await connectDB();
    console.log('✓ Connected to database');

    // Find a user and show
    const user = await User.findOne({ role: 'USER' });
    const show = await Show.findOne().populate('movie theatre screen');

    if (!user || !show) {
      console.log('❌ Missing test data. Run seed script first.');
      return;
    }

    console.log(`✓ Found user: ${user.name} (${user.email})`);
    console.log(`✓ Found show: ${show.movie.title} at ${show.theatre.name}`);

    // Create a test booking
    const testSeats = [
      { seatNumber: 'A1', row: 'A', column: 1, category: 'Premium', price: 250 },
      { seatNumber: 'A2', row: 'A', column: 2, category: 'Premium', price: 250 }
    ];

    const totalAmount = testSeats.reduce((sum, seat) => sum + seat.price, 0);
    const bookingId = `TEST_${Date.now()}`;

    const booking = await Booking.create({
      user: user._id,
      show: show._id,
      seats: testSeats,
      totalAmount,
      bookingId,
      bookingStatus: 'PENDING',
      paymentStatus: 'PENDING'
    });

    console.log(`✓ Created test booking: ${booking.bookingId}`);

    // Simulate payment
    const transactionId = `TXN_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    const payment = await Payment.create({
      booking: booking._id,
      user: user._id,
      amount: totalAmount,
      paymentMethod: 'CARD',
      transactionId,
      status: 'SUCCESS'
    });

    console.log(`✓ Created payment: ${payment.transactionId}`);

    // Update booking and generate QR
    booking.paymentStatus = 'COMPLETED';
    booking.bookingStatus = 'CONFIRMED';

    const qrData = JSON.stringify({
      bookingId: booking.bookingId,
      userId: booking.user,
      showId: booking.show,
      movieTitle: show.movie.title,
      theatreName: show.theatre.name,
      showDate: show.date,
      showTime: show.startTime,
      seats: booking.seats.map(s => s.seatNumber),
      totalAmount: booking.totalAmount,
      timestamp: new Date().toISOString()
    });

    booking.qrCode = await QRCode.toDataURL(qrData);
    await booking.save();

    console.log('✓ Generated QR code');
    console.log(`✓ QR Data: ${qrData}`);

    // Test QR validation
    console.log('\n🎯 Testing QR validation...');
    
    const validationResult = await validateQRCode(qrData, booking);
    console.log(`✓ QR validation: ${validationResult ? 'SUCCESS' : 'FAILED'}`);

    console.log('\n✅ Payment flow test completed successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`Booking ID: ${booking.bookingId}`);
    console.log(`Transaction ID: ${payment.transactionId}`);
    console.log(`Total Amount: ₹${totalAmount}`);
    console.log(`Seats: ${testSeats.map(s => s.seatNumber).join(', ')}`);
    console.log(`QR Code Generated: ${booking.qrCode ? 'YES' : 'NO'}`);

    // Clean up test data
    await Booking.findByIdAndDelete(booking._id);
    await Payment.findByIdAndDelete(payment._id);
    console.log('✓ Cleaned up test data');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

const validateQRCode = async (qrData, originalBooking) => {
  try {
    const parsedData = JSON.parse(qrData);
    
    const booking = await Booking.findOne({ bookingId: parsedData.bookingId });
    
    if (!booking) return false;
    if (booking.bookingStatus !== 'CONFIRMED') return false;
    if (booking.isScanned) return false;
    
    // In a real scenario, we'd check the date too
    return true;
  } catch (error) {
    return false;
  }
};

testPaymentFlow();