require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');

const fixMovieData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const movies = await Movie.find();
    console.log(`📋 Found ${movies.length} movies to fix`);

    let fixedCount = 0;

    for (const movie of movies) {
      const updates = {};
      
      // Fix undefined/null values
      if (!movie.director || movie.director === 'Unknown Director') {
        updates.director = 'Director Unknown';
      }
      if (!movie.language || movie.language === undefined) {
        updates.language = 'English';
      }
      if (!movie.rating || movie.rating === undefined) {
        updates.rating = 7.5;
      }
      if (!movie.price) {
        updates.price = 250;
      }
      if (!movie.posterUrl && movie.poster) {
        updates.posterUrl = movie.poster;
      }
      if (!movie.trailerUrl && movie.trailer) {
        updates.trailerUrl = movie.trailer;
      }
      if (!movie.cast || movie.cast.length === 0) {
        updates.cast = ['Cast Unknown'];
      }
      if (!movie.description) {
        updates.description = `${movie.title} is an exciting movie that you don't want to miss!`;
      }

      if (Object.keys(updates).length > 0) {
        await Movie.findByIdAndUpdate(movie._id, updates);
        console.log(`✅ Fixed: ${movie.title}`);
        fixedCount++;
      }
    }

    console.log(`\n🎯 Fix Results:`);
    console.log(`✅ Total movies: ${movies.length}`);
    console.log(`✅ Fixed movies: ${fixedCount}`);

    // Verify fixes
    console.log('\n🔍 Verifying fixes...');
    const verifyMovies = await Movie.find();
    const hasIssues = verifyMovies.some(m => 
      !m.director || !m.language || !m.rating || !m.price || !m.posterUrl || !m.description
    );
    
    console.log(`✅ All movies have required fields: ${!hasIssues ? 'Yes' : 'No'}`);

  } catch (error) {
    console.error('❌ Fix failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

fixMovieData();