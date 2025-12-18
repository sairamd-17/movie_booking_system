require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');

const migrateExistingMovies = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find movies missing required fields
    const movies = await Movie.find();
    console.log(`📋 Found ${movies.length} movies to check`);

    let updatedCount = 0;

    for (const movie of movies) {
      const updates = {};
      
      // Add missing fields with default values
      if (!movie.director) updates.director = 'Unknown Director';
      if (!movie.price) updates.price = 250; // Default price
      if (!movie.posterUrl && movie.poster) {
        updates.posterUrl = movie.poster;
      } else if (!movie.posterUrl) {
        updates.posterUrl = 'https://via.placeholder.com/300x450?text=No+Poster';
      }
      if (!movie.trailerUrl && movie.trailer) {
        updates.trailerUrl = movie.trailer;
      } else if (!movie.trailerUrl) {
        updates.trailerUrl = 'https://youtube.com/watch?v=dQw4w9WgXcQ';
      }
      if (typeof movie.rating === 'string') {
        // Convert old rating system (U/UA/A) to numeric
        const ratingMap = { 'U': 7.0, 'UA': 7.5, 'A': 8.0, 'S': 8.5 };
        updates.rating = ratingMap[movie.rating] || 7.0;
      }
      if (Array.isArray(movie.language)) {
        updates.language = movie.language[0] || 'English';
      }

      if (Object.keys(updates).length > 0) {
        await Movie.findByIdAndUpdate(movie._id, updates);
        console.log(`✅ Updated: ${movie.title}`);
        updatedCount++;
      }
    }

    console.log(`\n🎯 Migration Results:`);
    console.log(`✅ Total movies: ${movies.length}`);
    console.log(`✅ Updated movies: ${updatedCount}`);
    console.log(`✅ Migration completed successfully`);

  } catch (error) {
    console.error('❌ Migration failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

migrateExistingMovies();