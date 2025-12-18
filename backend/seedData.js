require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./db-connect/mongo');

const User = require('./models/User');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const Show = require('./models/Show');

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Movie.deleteMany({});
    await Theatre.deleteMany({});
    await Screen.deleteMany({});
    await Show.deleteMany({});

    console.log('Cleared existing data...');

    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@moviebook.com',
      password: adminPassword,
      phone: '9876543210',
      age: 30,
      role: 'ADMIN',
      location: { state: 'Tamil Nadu', district: 'Chennai' }
    });

    // Create Sample User
    const userPassword = await bcrypt.hash('user123', 12);
    const user = await User.create({
      name: 'John Doe',
      email: 'user@moviebook.com',
      password: userPassword,
      phone: '9876543211',
      age: 25,
      role: 'USER',
      location: { state: 'Tamil Nadu', district: 'Chennai' }
    });

    console.log('Created users...');

    // Create Movies
    const movieData = require('./movieData');
    const movies = await Movie.insertMany(movieData.concat([
      {
        title: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        duration: 148,
        genre: ['Action', 'Sci-Fi', 'Thriller'],
        language: ['English', 'Hindi', 'Tamil'],
        rating: 'UA',
        cast: [
          { name: 'Leonardo DiCaprio', role: 'Cobb', image: 'https://via.placeholder.com/150' },
          { name: 'Marion Cotillard', role: 'Mal', image: 'https://via.placeholder.com/150' }
        ],
        crew: [
          { name: 'Christopher Nolan', role: 'Director' }
        ],
        poster: 'https://via.placeholder.com/300x450?text=Inception',
        banner: 'https://via.placeholder.com/1200x500?text=Inception+Banner',
        trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
        releaseDate: new Date('2023-01-15'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
        duration: 152,
        genre: ['Action', 'Crime', 'Drama'],
        language: ['English', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Christian Bale', role: 'Batman', image: 'https://via.placeholder.com/150' },
          { name: 'Heath Ledger', role: 'Joker', image: 'https://via.placeholder.com/150' }
        ],
        crew: [
          { name: 'Christopher Nolan', role: 'Director' }
        ],
        poster: 'https://via.placeholder.com/300x450?text=Dark+Knight',
        banner: 'https://via.placeholder.com/1200x500?text=Dark+Knight+Banner',
        trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
        releaseDate: new Date('2023-02-10'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        duration: 169,
        genre: ['Adventure', 'Drama', 'Sci-Fi'],
        language: ['English', 'Tamil'],
        rating: 'UA',
        cast: [
          { name: 'Matthew McConaughey', role: 'Cooper', image: 'https://via.placeholder.com/150' },
          { name: 'Anne Hathaway', role: 'Brand', image: 'https://via.placeholder.com/150' }
        ],
        crew: [
          { name: 'Christopher Nolan', role: 'Director' }
        ],
        poster: 'https://via.placeholder.com/300x450?text=Interstellar',
        banner: 'https://via.placeholder.com/1200x500?text=Interstellar+Banner',
        trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
        releaseDate: new Date('2024-03-01'),
        status: 'UPCOMING'
      },
      {
        title: 'Deadpool 3',
        description: 'The merc with a mouth returns for another adventure.',
        duration: 120,
        genre: ['Action', 'Comedy'],
        language: ['English', 'Hindi'],
        rating: 'A',
        cast: [
          { name: 'Ryan Reynolds', role: 'Deadpool', image: 'https://via.placeholder.com/150' }
        ],
        crew: [
          { name: 'Shawn Levy', role: 'Director' }
        ],
        poster: 'https://via.placeholder.com/300x450?text=Deadpool+3',
        banner: 'https://via.placeholder.com/1200x500?text=Deadpool+3+Banner',
        trailer: 'https://www.youtube.com/embed/73_1biulkYk',
        releaseDate: new Date('2024-05-01'),
        status: 'UPCOMING'
      }
    ]));

    console.log('Created movies...');

    // Create Theatres
    const theatres = await Theatre.insertMany([
      {
        name: 'PVR Cinemas',
        location: {
          state: 'Tamil Nadu',
          district: 'Chennai',
          address: 'Phoenix Market City, Velachery',
          pincode: '600042'
        },
        facilities: ['Parking', 'Food Court', 'Wheelchair Access', '3D'],
        contactNumber: '9876543210',
        isActive: true
      },
      {
        name: 'INOX',
        location: {
          state: 'Tamil Nadu',
          district: 'Chennai',
          address: 'Express Avenue Mall, Royapettah',
          pincode: '600014'
        },
        facilities: ['Parking', 'Food Court', 'IMAX'],
        contactNumber: '9876543211',
        isActive: true
      },
      {
        name: 'Cinepolis',
        location: {
          state: 'Tamil Nadu',
          district: 'Coimbatore',
          address: 'Fun Republic Mall, RS Puram',
          pincode: '641002'
        },
        facilities: ['Parking', 'Food Court', '4DX'],
        contactNumber: '9876543212',
        isActive: true
      },
      {
        name: 'PVR Coimbatore',
        location: {
          state: 'Tamil Nadu',
          district: 'Coimbatore',
          address: 'Brookefields Mall, Saibaba Colony',
          pincode: '641011'
        },
        facilities: ['Parking', 'Food Court', '3D', 'Wheelchair Access'],
        contactNumber: '9876543213',
        isActive: true
      },
      {
        name: 'INOX Coimbatore',
        location: {
          state: 'Tamil Nadu',
          district: 'Coimbatore',
          address: 'Prozone Mall, Sathy Road',
          pincode: '641035'
        },
        facilities: ['Parking', 'Food Court', 'IMAX'],
        contactNumber: '9876543214',
        isActive: true
      }
    ]);

    console.log('Created theatres...');

    // Create Screens
    const screens = await Screen.insertMany([
      {
        name: 'Screen 1',
        theatre: theatres[0]._id,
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
      },
      {
        name: 'Screen 2',
        theatre: theatres[0]._id,
        seatLayout: {
          rows: 8,
          columns: 12,
          categories: [
            { name: 'Premium', price: 400, rows: ['A', 'B'] },
            { name: 'Gold', price: 250, rows: ['C', 'D', 'E', 'F'] },
            { name: 'Silver', price: 180, rows: ['G', 'H'] }
          ]
        },
        totalSeats: 96,
        screenType: '3D'
      },
      {
        name: 'Screen 1',
        theatre: theatres[1]._id,
        seatLayout: {
          rows: 12,
          columns: 18,
          categories: [
            { name: 'Platinum', price: 500, rows: ['A', 'B', 'C'] },
            { name: 'Gold', price: 300, rows: ['D', 'E', 'F', 'G', 'H'] },
            { name: 'Silver', price: 200, rows: ['I', 'J', 'K', 'L'] }
          ]
        },
        totalSeats: 216,
        screenType: 'IMAX'
      },
      {
        name: 'Screen 1',
        theatre: theatres[2]._id,
        seatLayout: {
          rows: 10,
          columns: 15,
          categories: [
            { name: 'Premium', price: 250, rows: ['A', 'B', 'C'] },
            { name: 'Gold', price: 180, rows: ['D', 'E', 'F', 'G'] },
            { name: 'Silver', price: 130, rows: ['H', 'I', 'J'] }
          ]
        },
        totalSeats: 150,
        screenType: '2D'
      },
      {
        name: 'Screen 1',
        theatre: theatres[3]._id,
        seatLayout: {
          rows: 10,
          columns: 15,
          categories: [
            { name: 'Premium', price: 280, rows: ['A', 'B', 'C'] },
            { name: 'Gold', price: 200, rows: ['D', 'E', 'F', 'G'] },
            { name: 'Silver', price: 150, rows: ['H', 'I', 'J'] }
          ]
        },
        totalSeats: 150,
        screenType: '3D'
      },
      {
        name: 'Screen 1',
        theatre: theatres[4]._id,
        seatLayout: {
          rows: 12,
          columns: 18,
          categories: [
            { name: 'Platinum', price: 400, rows: ['A', 'B', 'C'] },
            { name: 'Gold', price: 280, rows: ['D', 'E', 'F', 'G', 'H'] },
            { name: 'Silver', price: 180, rows: ['I', 'J', 'K', 'L'] }
          ]
        },
        totalSeats: 216,
        screenType: 'IMAX'
      }
    ]);

    console.log('Created screens...');

    // Create Shows
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const shows = await Show.insertMany([
      {
        movie: movies[0]._id,
        theatre: theatres[0]._id,
        screen: screens[0]._id,
        date: today,
        startTime: '10:00',
        endTime: '12:30',
        language: 'English',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[0]._id,
        theatre: theatres[0]._id,
        screen: screens[0]._id,
        date: today,
        startTime: '14:00',
        endTime: '16:30',
        language: 'Hindi',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[0]._id,
        theatre: theatres[0]._id,
        screen: screens[1]._id,
        date: today,
        startTime: '18:00',
        endTime: '20:30',
        language: 'Tamil',
        availableSeats: 96,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[1]._id,
        screen: screens[2]._id,
        date: today,
        startTime: '11:00',
        endTime: '13:30',
        language: 'English',
        availableSeats: 216,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[1]._id,
        screen: screens[2]._id,
        date: today,
        startTime: '19:00',
        endTime: '21:30',
        language: 'Hindi',
        availableSeats: 216,
        bookedSeats: []
      },
      {
        movie: movies[0]._id,
        theatre: theatres[0]._id,
        screen: screens[0]._id,
        date: tomorrow,
        startTime: '10:00',
        endTime: '12:30',
        language: 'English',
        availableSeats: 150,
        bookedSeats: []
      },
      // Coimbatore Shows - Today
      {
        movie: movies[0]._id,
        theatre: theatres[2]._id,
        screen: screens[3]._id,
        date: today,
        startTime: '10:00',
        endTime: '12:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[0]._id,
        theatre: theatres[2]._id,
        screen: screens[3]._id,
        date: today,
        startTime: '14:00',
        endTime: '16:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[0]._id,
        theatre: theatres[2]._id,
        screen: screens[3]._id,
        date: today,
        startTime: '18:30',
        endTime: '21:00',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[3]._id,
        screen: screens[4]._id,
        date: today,
        startTime: '11:00',
        endTime: '13:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[3]._id,
        screen: screens[4]._id,
        date: today,
        startTime: '15:00',
        endTime: '17:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[3]._id,
        screen: screens[4]._id,
        date: today,
        startTime: '19:00',
        endTime: '21:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[2]._id,
        theatre: theatres[4]._id,
        screen: screens[5]._id,
        date: today,
        startTime: '10:30',
        endTime: '13:00',
        language: 'Tamil',
        availableSeats: 216,
        bookedSeats: []
      },
      {
        movie: movies[2]._id,
        theatre: theatres[4]._id,
        screen: screens[5]._id,
        date: today,
        startTime: '14:30',
        endTime: '17:00',
        language: 'Tamil',
        availableSeats: 216,
        bookedSeats: []
      },
      {
        movie: movies[2]._id,
        theatre: theatres[4]._id,
        screen: screens[5]._id,
        date: today,
        startTime: '18:00',
        endTime: '20:30',
        language: 'Tamil',
        availableSeats: 216,
        bookedSeats: []
      },
      {
        movie: movies[3]._id,
        theatre: theatres[2]._id,
        screen: screens[3]._id,
        date: today,
        startTime: '21:30',
        endTime: '23:59',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[4]._id,
        theatre: theatres[3]._id,
        screen: screens[4]._id,
        date: today,
        startTime: '22:00',
        endTime: '00:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      // Tomorrow shows
      {
        movie: movies[0]._id,
        theatre: theatres[2]._id,
        screen: screens[3]._id,
        date: tomorrow,
        startTime: '10:00',
        endTime: '12:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[1]._id,
        theatre: theatres[3]._id,
        screen: screens[4]._id,
        date: tomorrow,
        startTime: '11:00',
        endTime: '13:30',
        language: 'Tamil',
        availableSeats: 150,
        bookedSeats: []
      },
      {
        movie: movies[2]._id,
        theatre: theatres[4]._id,
        screen: screens[5]._id,
        date: tomorrow,
        startTime: '14:00',
        endTime: '16:30',
        language: 'Tamil',
        availableSeats: 216,
        bookedSeats: []
      }
    ]);

    console.log('Created shows...');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Admin: admin@moviebook.com / admin123');
    console.log('User: user@moviebook.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
