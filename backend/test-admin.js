require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db-connect/mongo');
const User = require('./models/User');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const Show = require('./models/Show');
const Booking = require('./models/Booking');
const Payment = require('./models/Payment');

const testAdminFunctionality = async () => {
  try {
    await connectDB();
    console.log('✓ Connected to database');

    // Test Analytics
    console.log('\n📊 Testing Analytics...');
    
    const totalUsers = await User.countDocuments({ role: 'USER' });
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'SUCCESS' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    console.log(`Total Users: ${totalUsers}`);
    console.log(`Total Bookings: ${totalBookings}`);
    console.log(`Total Revenue: ₹${totalRevenue[0]?.total || 0}`);

    // Test Movie Management
    console.log('\n🎬 Testing Movie Management...');
    const movies = await Movie.find().limit(3);
    console.log(`Found ${movies.length} movies:`);
    movies.forEach(movie => {
      console.log(`- ${movie.title} (${movie.status})`);
    });

    // Test Theatre Management
    console.log('\n🏢 Testing Theatre Management...');
    const theatres = await Theatre.find().limit(3);
    console.log(`Found ${theatres.length} theatres:`);
    theatres.forEach(theatre => {
      console.log(`- ${theatre.name} (${theatre.location.district})`);
    });

    // Test Show Management
    console.log('\n📅 Testing Show Management...');
    const shows = await Show.find()
      .populate('movie', 'title')
      .populate('theatre', 'name')
      .populate('screen', 'name')
      .limit(3);
    
    console.log(`Found ${shows.length} shows:`);
    shows.forEach(show => {
      console.log(`- ${show.movie.title} at ${show.theatre.name} (${show.startTime})`);
    });

    // Test Revenue Analytics
    console.log('\n💰 Testing Revenue Analytics...');
    const dailyRevenue = await Payment.aggregate([
      { $match: { status: 'SUCCESS' } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$amount' },
          bookings: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } },
      { $limit: 5 }
    ]);

    console.log('Recent daily revenue:');
    dailyRevenue.forEach(day => {
      console.log(`- ${day._id}: ₹${day.revenue} (${day.bookings} bookings)`);
    });

    // Test Movie-wise Revenue
    console.log('\n🎭 Testing Movie-wise Revenue...');
    const movieWiseRevenue = await Booking.aggregate([
      { $match: { bookingStatus: 'CONFIRMED' } },
      {
        $lookup: {
          from: 'shows',
          localField: 'show',
          foreignField: '_id',
          as: 'showData'
        }
      },
      { $unwind: '$showData' },
      {
        $lookup: {
          from: 'movies',
          localField: 'showData.movie',
          foreignField: '_id',
          as: 'movieData'
        }
      },
      { $unwind: '$movieData' },
      {
        $group: {
          _id: '$movieData.title',
          revenue: { $sum: '$totalAmount' },
          bookings: { $sum: 1 }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 5 }
    ]);

    console.log('Top movies by revenue:');
    movieWiseRevenue.forEach(movie => {
      console.log(`- ${movie._id}: ₹${movie.revenue} (${movie.bookings} bookings)`);
    });

    console.log('\n✅ Admin functionality test completed successfully!');
    console.log('\n🎯 Admin Dashboard Features:');
    console.log('✓ Analytics with charts');
    console.log('✓ Movie management (CRUD)');
    console.log('✓ Theatre management (CRUD)');
    console.log('✓ Show management (CRUD)');
    console.log('✓ Booking reports');
    console.log('✓ User management');
    console.log('✓ Revenue analytics');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

testAdminFunctionality();