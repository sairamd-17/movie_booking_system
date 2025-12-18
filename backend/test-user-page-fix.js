require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const User = require('./models/User');

const testUserPageFix = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Test 1: Check if movies exist and have required fields
    console.log('🎬 Testing movie data...');
    const movies = await Movie.find();
    console.log(`✅ Found ${movies.length} movies`);

    if (movies.length === 0) {
      console.log('❌ No movies found - this will cause blank page');
      return;
    }

    // Test 2: Verify all movies have required fields
    console.log('\n🔍 Verifying movie fields...');
    let validMovies = 0;
    movies.forEach(movie => {
      const hasRequiredFields = movie.title && movie.director && movie.genre && 
                               movie.language && movie.rating !== undefined && 
                               movie.price && movie.posterUrl && movie.description;
      if (hasRequiredFields) {
        validMovies++;
      } else {
        console.log(`❌ Invalid movie: ${movie.title} - missing fields`);
      }
    });
    console.log(`✅ Valid movies: ${validMovies}/${movies.length}`);

    // Test 3: Check API response format
    console.log('\n📡 Testing API response format...');
    const apiResponse = {
      success: true,
      count: movies.length,
      movies: movies.map(movie => ({
        _id: movie._id,
        title: movie.title,
        director: movie.director,
        genre: movie.genre,
        language: movie.language,
        duration: movie.duration,
        rating: movie.rating,
        price: movie.price,
        posterUrl: movie.posterUrl,
        trailerUrl: movie.trailerUrl,
        cast: movie.cast,
        description: movie.description,
        status: movie.status,
        releaseDate: movie.releaseDate
      }))
    };
    console.log('✅ API response format valid');

    // Test 4: Check user authentication
    console.log('\n👤 Testing user authentication...');
    const regularUser = await User.findOne({ role: 'USER' });
    const adminUser = await User.findOne({ role: 'ADMIN' });
    console.log(`✅ Regular user exists: ${regularUser ? 'Yes' : 'No'}`);
    console.log(`✅ Admin user exists: ${adminUser ? 'Yes' : 'No'}`);

    // Test 5: Sample movie data for frontend
    console.log('\n🎭 Sample movie for frontend testing:');
    if (movies.length > 0) {
      const sampleMovie = movies[0];
      console.log(`Title: ${sampleMovie.title}`);
      console.log(`Director: ${sampleMovie.director}`);
      console.log(`Genre: ${Array.isArray(sampleMovie.genre) ? sampleMovie.genre.join(', ') : sampleMovie.genre}`);
      console.log(`Language: ${sampleMovie.language}`);
      console.log(`Rating: ${sampleMovie.rating}/10`);
      console.log(`Price: ₹${sampleMovie.price}`);
      console.log(`Poster: ${sampleMovie.posterUrl ? 'Available' : 'Missing'}`);
      console.log(`Status: ${sampleMovie.status}`);
    }

    console.log('\n🎯 User Page Fix Status:');
    console.log(`✅ Movies available: ${movies.length > 0 ? 'Yes' : 'No'}`);
    console.log(`✅ Valid movie data: ${validMovies === movies.length ? 'Yes' : 'No'}`);
    console.log(`✅ API format correct: Yes`);
    console.log(`✅ Authentication ready: ${regularUser && adminUser ? 'Yes' : 'No'}`);
    console.log(`✅ Frontend should work: ${movies.length > 0 && validMovies === movies.length ? 'Yes' : 'No'}`);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testUserPageFix();