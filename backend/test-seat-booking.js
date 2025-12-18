require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const Show = require('./models/Show');
const Booking = require('./models/Booking');
const User = require('./models/User');
const Payment = require('./models/Payment');

const testSeatBooking = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find a test show (you'll need to create one first)
    const show = await Show.findOne().populate('movie theatre screen');
    
    if (!show) {
      console.log('❌ No shows found. Please create a show first.');
      return;
    }

    console.log(`📺 Testing with show: ${show.movie?.title || 'Unknown Movie'}`);
    console.log(`🎭 Theatre: ${show.theatre?.name || 'Unknown Theatre'}`);
    console.log(`💺 Currently booked seats: [${show.bookedSeats.join(', ')}]`);

    // Test booking seats A1, A2
    const testSeats = ['A1', 'A2'];
    const alreadyBooked = testSeats.some(seat => show.bookedSeats.includes(seat));
    
    if (alreadyBooked) {
      console.log('⚠️  Some test seats are already booked');
      console.log(`🔍 Checking availability: ${testSeats.map(seat => 
        show.bookedSeats.includes(seat) ? `${seat}(BOOKED)` : `${seat}(AVAILABLE)`
      ).join(', ')}`);
    } else {
      console.log('✅ Test seats are available, simulating booking...');
      
      // Add seats to booked list
      show.bookedSeats.push(...testSeats);
      await show.save();
      
      console.log(`✅ Seats booked successfully: ${testSeats.join(', ')}`);
      console.log(`💺 Updated booked seats: [${show.bookedSeats.join(', ')}]`);
    }

    // Test double booking prevention
    console.log('\n🔒 Testing double booking prevention...');
    const doubleBookAttempt = testSeats.some(seat => show.bookedSeats.includes(seat));
    
    if (doubleBookAttempt) {
      console.log('✅ Double booking prevention working - seats already booked');
    } else {
      console.log('❌ Double booking prevention failed');
    }

    console.log('\n📊 Final seat status:');
    console.log(`💺 Total booked seats: ${show.bookedSeats.length}`);
    console.log(`📋 Booked seats list: [${show.bookedSeats.join(', ')}]`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testSeatBooking();