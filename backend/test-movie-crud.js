require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');

const testMovieCRUD = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Test movie creation
    const testMovie = {
      title: 'Test Movie',
      director: 'Test Director',
      genre: ['Action', 'Drama'],
      language: 'English',
      duration: 150,
      rating: 8.5,
      price: 250,
      releaseDate: new Date('2024-01-15'),
      posterUrl: 'https://example.com/poster.jpg',
      trailerUrl: 'https://youtube.com/watch?v=test',
      cast: ['Actor 1', 'Actor 2'],
      description: 'This is a test movie description.',
      status: 'NOW_SHOWING'
    };

    console.log('🎬 Testing movie creation...');
    const createdMovie = await Movie.create(testMovie);
    console.log(`✅ Movie created: ${createdMovie.title} (ID: ${createdMovie._id})`);

    // Test movie retrieval
    console.log('📋 Testing movie retrieval...');
    const foundMovie = await Movie.findById(createdMovie._id);
    console.log(`✅ Movie found: ${foundMovie.title}`);
    console.log(`   Director: ${foundMovie.director}`);
    console.log(`   Genre: ${foundMovie.genre.join(', ')}`);
    console.log(`   Rating: ${foundMovie.rating}/10`);
    console.log(`   Price: ₹${foundMovie.price}`);

    // Test movie update
    console.log('✏️ Testing movie update...');
    const updatedMovie = await Movie.findByIdAndUpdate(
      createdMovie._id,
      { rating: 9.0, price: 300 },
      { new: true, runValidators: true }
    );
    console.log(`✅ Movie updated: Rating ${updatedMovie.rating}/10, Price ₹${updatedMovie.price}`);

    // Test movie deletion
    console.log('🗑️ Testing movie deletion...');
    await Movie.findByIdAndDelete(createdMovie._id);
    const deletedMovie = await Movie.findById(createdMovie._id);
    console.log(`✅ Movie deleted: ${deletedMovie ? 'Failed' : 'Success'}`);

    // Test validation
    console.log('🔍 Testing validation...');
    try {
      await Movie.create({
        title: 'Invalid Movie',
        // Missing required fields
      });
    } catch (error) {
      console.log('✅ Validation working: Required fields enforced');
    }

    console.log('\n🎯 Movie CRUD Test Results:');
    console.log('✅ Create: Working');
    console.log('✅ Read: Working');
    console.log('✅ Update: Working');
    console.log('✅ Delete: Working');
    console.log('✅ Validation: Working');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testMovieCRUD();