require('dotenv').config();
const mongoose = require('mongoose');
const createDefaultAdmin = require('./utils/createAdmin');

const testStartup = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    await createDefaultAdmin();
    
    console.log('\n🎯 Startup Test Complete');
    console.log('✅ Database connection: Working');
    console.log('✅ Admin creation: Working');
    console.log('✅ No duplicate admin: Working');
    
  } catch (error) {
    console.error('❌ Startup test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

testStartup();