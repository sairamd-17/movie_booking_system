require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Screen = require('./models/Screen');
const Show = require('./models/Show');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Movie.deleteMany({});
    await Theatre.deleteMany({});
    await Screen.deleteMany({});
    await Show.deleteMany({});

    console.log('Cleared existing data');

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

    // Create Sample Users
    const userPassword = await bcrypt.hash('user123', 12);
    const users = await User.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: userPassword,
        phone: '9876543211',
        age: 25,
        role: 'USER',
        location: { state: 'Tamil Nadu', district: 'Chennai' }
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: userPassword,
        phone: '9876543212',
        age: 22,
        role: 'USER',
        location: { state: 'Tamil Nadu', district: 'Coimbatore' }
      },
      {
        name: 'Minor User',
        email: 'minor@example.com',
        password: userPassword,
        phone: '9876543213',
        age: 16,
        role: 'USER',
        location: { state: 'Tamil Nadu', district: 'Chennai' }
      }
    ]);

    console.log('Created users');

    // Create Movies
    const movies = await Movie.create([
      {
        title: 'Avengers: Endgame',
        description: 'The epic conclusion to the Infinity Saga that became a defining moment in cinematic history.',
        duration: 181,
        genre: ['Action', 'Adventure', 'Drama'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Robert Downey Jr.', role: 'Tony Stark / Iron Man', image: 'https://example.com/rdj.jpg' },
          { name: 'Chris Evans', role: 'Steve Rogers / Captain America', image: 'https://example.com/evans.jpg' },
          { name: 'Mark Ruffalo', role: 'Bruce Banner / Hulk', image: 'https://example.com/ruffalo.jpg' }
        ],
        crew: [
          { name: 'Anthony Russo', role: 'Director' },
          { name: 'Joe Russo', role: 'Director' },
          { name: 'Kevin Feige', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
        banner: 'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
        trailer: 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
        releaseDate: new Date('2019-04-26'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Spider-Man: No Way Home',
        description: 'Peter Parker seeks help from Doctor Strange to make the world forget his identity as Spider-Man.',
        duration: 148,
        genre: ['Action', 'Adventure', 'Fantasy'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Tom Holland', role: 'Peter Parker / Spider-Man', image: 'https://example.com/holland.jpg' },
          { name: 'Zendaya', role: 'MJ', image: 'https://example.com/zendaya.jpg' },
          { name: 'Benedict Cumberbatch', role: 'Doctor Strange', image: 'https://example.com/cumberbatch.jpg' }
        ],
        crew: [
          { name: 'Jon Watts', role: 'Director' },
          { name: 'Kevin Feige', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
        banner: 'https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg',
        trailer: 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
        releaseDate: new Date('2021-12-17'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'RRR',
        description: 'A fictional story about two legendary revolutionaries and their journey away from home.',
        duration: 187,
        genre: ['Action', 'Drama', 'History'],
        language: ['Telugu', 'Tamil', 'Hindi', 'English'],
        rating: 'UA',
        cast: [
          { name: 'N. T. Rama Rao Jr.', role: 'Komaram Bheem', image: 'https://example.com/ntr.jpg' },
          { name: 'Ram Charan', role: 'Alluri Sitarama Raju', image: 'https://example.com/ramcharan.jpg' },
          { name: 'Alia Bhatt', role: 'Sita', image: 'https://example.com/alia.jpg' }
        ],
        crew: [
          { name: 'S. S. Rajamouli', role: 'Director' },
          { name: 'D. V. V. Danayya', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/f4aul3FyD3jv3v4bul1IrkWZvzq.jpg',
        banner: 'https://image.tmdb.org/t/p/original/8tNX0s2OJWZqhAmObW2reWrWReH.jpg',
        trailer: 'https://www.youtube.com/watch?v=f_vbAtFSEc0',
        releaseDate: new Date('2022-03-25'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Pushpa: The Rise',
        description: 'A laborer named Pushpa makes enemies as he rises in the world of red sandalwood smuggling.',
        duration: 179,
        genre: ['Action', 'Crime', 'Drama'],
        language: ['Telugu', 'Tamil', 'Hindi'],
        rating: 'A',
        cast: [
          { name: 'Allu Arjun', role: 'Pushpa Raj', image: 'https://example.com/alluarjun.jpg' },
          { name: 'Rashmika Mandanna', role: 'Srivalli', image: 'https://example.com/rashmika.jpg' },
          { name: 'Fahadh Faasil', role: 'Bhanwar Singh Shekhawat', image: 'https://example.com/fahadh.jpg' }
        ],
        crew: [
          { name: 'Sukumar', role: 'Director' },
          { name: 'Naveen Yerneni', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/pKmUZB92s6euNREWqk4tpzAhqau.jpg',
        banner: 'https://image.tmdb.org/t/p/original/xCEg6KowNISWvMh8GvPSxtdf9TO.jpg',
        trailer: 'https://www.youtube.com/watch?v=pKctjlxbFDQ',
        releaseDate: new Date('2021-12-17'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Avatar: The Way of Water',
        description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.',
        duration: 192,
        genre: ['Action', 'Adventure', 'Fantasy'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Sam Worthington', role: 'Jake Sully', image: 'https://example.com/sam.jpg' },
          { name: 'Zoe Saldana', role: 'Neytiri', image: 'https://example.com/zoe.jpg' },
          { name: 'Sigourney Weaver', role: 'Kiri', image: 'https://example.com/sigourney.jpg' }
        ],
        crew: [
          { name: 'James Cameron', role: 'Director' },
          { name: 'James Cameron', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
        banner: 'https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg',
        trailer: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
        releaseDate: new Date('2022-12-16'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Top Gun: Maverick',
        description: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator.',
        duration: 131,
        genre: ['Action', 'Drama'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Tom Cruise', role: 'Pete "Maverick" Mitchell', image: 'https://example.com/cruise.jpg' },
          { name: 'Miles Teller', role: 'Bradley "Rooster" Bradshaw', image: 'https://example.com/teller.jpg' },
          { name: 'Jennifer Connelly', role: 'Penny Benjamin', image: 'https://example.com/connelly.jpg' }
        ],
        crew: [
          { name: 'Joseph Kosinski', role: 'Director' },
          { name: 'Jerry Bruckheimer', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
        banner: 'https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg',
        trailer: 'https://www.youtube.com/watch?v=qSqVVswa420',
        releaseDate: new Date('2022-05-27'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Black Panther: Wakanda Forever',
        description: 'The people of Wakanda fight to protect their home from intervening world powers.',
        duration: 161,
        genre: ['Action', 'Adventure', 'Drama'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Letitia Wright', role: 'Shuri', image: 'https://example.com/letitia.jpg' },
          { name: 'Angela Bassett', role: 'Queen Ramonda', image: 'https://example.com/angela.jpg' },
          { name: 'Tenoch Huerta', role: 'Namor', image: 'https://example.com/tenoch.jpg' }
        ],
        crew: [
          { name: 'Ryan Coogler', role: 'Director' },
          { name: 'Kevin Feige', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg',
        banner: 'https://image.tmdb.org/t/p/original/yYrvN5WFeGYjJnRzhY0QXuo4Isw.jpg',
        trailer: 'https://www.youtube.com/watch?v=_Z3QKkl1WyM',
        releaseDate: new Date('2022-11-11'),
        status: 'NOW_SHOWING'
      },
      {
        title: 'Dune: Part Two',
        description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators.',
        duration: 166,
        genre: ['Action', 'Adventure', 'Drama'],
        language: ['English', 'Tamil', 'Hindi'],
        rating: 'UA',
        cast: [
          { name: 'Timothée Chalamet', role: 'Paul Atreides', image: 'https://example.com/timothee.jpg' },
          { name: 'Zendaya', role: 'Chani', image: 'https://example.com/zendaya2.jpg' },
          { name: 'Rebecca Ferguson', role: 'Lady Jessica', image: 'https://example.com/rebecca.jpg' }
        ],
        crew: [
          { name: 'Denis Villeneuve', role: 'Director' },
          { name: 'Mary Parent', role: 'Producer' }
        ],
        poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
        banner: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
        trailer: 'https://www.youtube.com/watch?v=Way9Dexny3w',
        releaseDate: new Date('2024-03-01'),
        status: 'UPCOMING'
      }
    ]);

    console.log('Created movies');

    // Create Theatres
    const theatres = await Theatre.create([
      {
        name: 'PVR Cinemas - Phoenix MarketCity',
        location: {
          state: 'Tamil Nadu',
          district: 'Chennai',
          address: '142, Velachery Main Road, Velachery',
          pincode: '600042'
        },
        facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'Air Conditioning'],
        contactNumber: '044-12345678',
        isActive: true
      },
      {
        name: 'INOX - Express Avenue',
        location: {
          state: 'Tamil Nadu',
          district: 'Chennai',
          address: 'Express Avenue Mall, Royapettah',
          pincode: '600014'
        },
        facilities: ['Parking', 'Food Court', 'Wheelchair Access', 'IMAX'],
        contactNumber: '044-87654321',
        isActive: true
      },
      {
        name: 'Sathyam Cinemas',
        location: {
          state: 'Tamil Nadu',
          district: 'Chennai',
          address: 'Royapettah, Chennai',
          pincode: '600014'
        },
        facilities: ['Parking', 'Food Court', 'Premium Seating'],
        contactNumber: '044-11223344',
        isActive: true
      },
      {
        name: 'Fun Republic Mall',
        location: {
          state: 'Tamil Nadu',
          district: 'Coimbatore',
          address: 'Avinashi Road, Coimbatore',
          pincode: '641018'
        },
        facilities: ['Parking', 'Food Court', 'Gaming Zone'],
        contactNumber: '0422-1234567',
        isActive: true
      }
    ]);

    console.log('Created theatres');

    // Create Screens
    const screens = [];
    for (let theatre of theatres) {
      // Create 3 screens per theatre
      for (let i = 1; i <= 3; i++) {
        const screen = await Screen.create({
          name: `Screen ${i}`,
          theatre: theatre._id,
          seatLayout: {
            rows: 10,
            columns: 15,
            categories: [
              { name: 'Premium', price: 250, rows: ['A', 'B'] },
              { name: 'Gold', price: 200, rows: ['C', 'D', 'E', 'F'] },
              { name: 'Silver', price: 150, rows: ['G', 'H', 'I', 'J'] }
            ]
          },
          totalSeats: 150,
          screenType: i === 1 ? 'IMAX' : i === 2 ? '3D' : '2D'
        });
        screens.push(screen);
      }
    }

    console.log('Created screens');

    // Create Shows
    const shows = [];
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfter = new Date(today);
    dayAfter.setDate(dayAfter.getDate() + 2);

    const showTimes = ['10:00', '13:30', '17:00', '20:30'];
    const dates = [today, tomorrow, dayAfter];

    for (let movie of movies.slice(0, 6)) { // Only NOW_SHOWING movies
      for (let screen of screens.slice(0, 6)) { // First 6 screens
        for (let date of dates) {
          for (let time of showTimes) {
            const [hours, minutes] = time.split(':');
            const endTime = new Date(date);
            endTime.setHours(parseInt(hours) + Math.floor(movie.duration / 60), 
                           parseInt(minutes) + (movie.duration % 60));
            
            const show = await Show.create({
              movie: movie._id,
              theatre: screen.theatre,
              screen: screen._id,
              date: new Date(date.setHours(0, 0, 0, 0)),
              startTime: time,
              endTime: `${endTime.getHours().toString().padStart(2, '0')}:${endTime.getMinutes().toString().padStart(2, '0')}`,
              language: movie.language[0],
              availableSeats: screen.totalSeats,
              bookedSeats: []
            });
            shows.push(show);
          }
        }
      }
    }

    console.log('Created shows');

    console.log('\n=== SEED DATA COMPLETED ===');
    console.log(`Created ${users.length + 1} users (including admin)`);
    console.log(`Created ${movies.length} movies`);
    console.log(`Created ${theatres.length} theatres`);
    console.log(`Created ${screens.length} screens`);
    console.log(`Created ${shows.length} shows`);
    
    console.log('\n=== LOGIN CREDENTIALS ===');
    console.log('Admin: admin@moviebook.com / admin123');
    console.log('User: john@example.com / user123');
    console.log('User: jane@example.com / user123');
    console.log('Minor User: minor@example.com / user123 (Age: 16 - Cannot book A-rated movies)');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => {
  seedData();
});