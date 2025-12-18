22222222222222222222 0,ṁ   
.0require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./db-connect/mongo');

const User = require('./models/User');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const Show = require('./models/Show');

const seedFinal = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Movie.deleteMany({});
    await Theatre.deleteMany({});
    await Screen.deleteMany({});
    await Show.deleteMany({});

    console.log('✓ Cleared database');

    // Create Users
    const users = await User.insertMany([
      {
        name: 'Admin',
        email: 'admin@moviebook.com',
        password: await bcrypt.hash('admin123', 12),
        phone: '9876543210',
        age: 30,
        role: 'ADMIN'
      },
      {
        name: 'Sairam D',
        email: 'user@moviebook.com',
        password: await bcrypt.hash('user123', 12),
        phone: '9876543211',
        age: 25,
        role: 'USER'
      }
    ]);
    console.log('✓ Created users');

    // Create Movies
    const movieData = require('./movieData');
    const movies = await Movie.insertMany(movieData);
    console.log(`✓ Created ${movies.length} movies`);

    // Create Theatres
    const theatres = await Theatre.insertMany([
      {
        name: 'PVR Cinemas',
        location: { state: 'Tamil Nadu', district: 'Coimbatore', address: 'Brookefields Mall', pincode: '641011' },
        facilities: ['Parking', 'Food Court', '3D'],
        contactNumber: '9876543210',
        isActive: true
      },
      {
        name: 'INOX',
        location: { state: 'Tamil Nadu', district: 'Coimbatore', address: 'Prozone Mall', pincode: '641035' },
        facilities: ['Parking', 'Food Court', 'IMAX'],
        contactNumber: '9876543211',
        isActive: true
      },
      {
        name: 'Cinepolis',
        location: { state: 'Tamil Nadu', district: 'Coimbatore', address: 'Fun Republic Mall', pincode: '641002' },
        facilities: ['Parking', 'Food Court', '4DX'],
        contactNumber: '9876543212',
        isActive: true
      }
    ]);
    console.log('✓ Created theatres');

    // Create Screens (one per theatre)
    const screens = [];
    for (let theatre of theatres) {
      const screen = await Screen.create({
        name: 'Screen 1',
        theatre: theatre._id,
        seatLayout: {
          rows: 10,
          columns: 15,
          categories: [
            { name: 'Premium', price: 300, rows: ['A', 'B', 'C'] },
            { name: 'Gold', price: 200, rows: ['D', 'E', 'F', 'G'] },
            { name: 'Silver', price: 150, rows: ['H', 'I', 'J'] }
          ]
        },
        totalSeats: 150,
        screenType: '2D'
      });
      screens.push(screen);
    }
    console.log('✓ Created screens');

    // Create Shows - EVERY MOVIE in EVERY THEATRE for NEXT 30 DAYS
    const shows = [];
    const timeSlots = ['10:00', '13:30', '17:00', '20:30'];
    const endTimes = ['12:30', '16:00', '19:30', '23:00'];

    for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
      const showDate = new Date();
      showDate.setDate(showDate.getDate() + dayOffset);
      showDate.setHours(0, 0, 0, 0);

      for (let movie of movies) {
        for (let i = 0; i < theatres.length; i++) {
          for (let j = 0; j < timeSlots.length; j++) {
            shows.push({
              movie: movie._id,
              theatre: theatres[i]._id,
              screen: screens[i]._id,
              date: showDate,
              startTime: timeSlots[j],
              endTime: endTimes[j],
              language: movie.language[0],
              availableSeats: 150,
              bookedSeats: []
            });
          }
        }
      }
    }

    await Show.insertMany(shows);
    console.log(`✓ Created ${shows.length} shows`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Credentials:');
    console.log('Admin: admin@moviebook.com / admin123');
    console.log('User: user@moviebook.com / user123');
    console.log(`\n📊 Summary:`);
    console.log(`Movies: ${movies.length}`);
    console.log(`Theatres: ${theatres.length}`);
    console.log(`Screens: ${screens.length}`);
    console.log(`Shows: ${shows.length} (30 days × ${movies.length} movies × 3 theatres × 4 times)`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedFinal();
