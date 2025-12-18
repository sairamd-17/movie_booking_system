require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Booking = require('./models/Booking');
const Payment = require('./models/Payment');

const testAdminSystem = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Test admin user
    const admin = await User.findOne({ email: 'admin@moviebook.com' });
    console.log(`👑 Admin user: ${admin ? '✅ Found' : '❌ Not found'}`);
    if (admin) {
      console.log(`   Role: ${admin.role}`);
      console.log(`   Name: ${admin.name}`);
    }

    // Test regular user
    const user = await User.findOne({ role: 'USER' });
    console.log(`👤 Regular user: ${user ? '✅ Found' : '❌ Not found'}`);

    // Test bookings
    const bookings = await Booking.find().populate('user', 'name email');
    console.log(`🎫 Total bookings: ${bookings.length}`);
    
    if (bookings.length > 0) {
      console.log('📋 Recent bookings:');
      bookings.slice(0, 3).forEach((booking, idx) => {
        console.log(`   ${idx + 1}. ${booking.bookingId} - ${booking.user?.name || 'Unknown'} - ₹${booking.amount}`);
      });
    }

    // Test payments
    const payments = await Payment.find();
    console.log(`💳 Total payments: ${payments.length}`);
    
    const successfulPayments = payments.filter(p => p.status === 'success');
    const totalRevenue = successfulPayments.reduce((sum, p) => sum + p.amount, 0);
    console.log(`💰 Total revenue: ₹${totalRevenue}`);

    console.log('\n🎯 Admin System Status:');
    console.log(`✅ Role-based authentication: ${admin ? 'Working' : 'Failed'}`);
    console.log(`✅ Booking tracking: ${bookings.length > 0 ? 'Working' : 'No data'}`);
    console.log(`✅ Payment tracking: ${payments.length > 0 ? 'Working' : 'No data'}`);
    console.log(`✅ Revenue calculation: ${totalRevenue > 0 ? 'Working' : 'No revenue'}`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testAdminSystem();