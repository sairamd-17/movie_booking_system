require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const fixAdminPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Delete existing admin
    await User.deleteOne({ email: 'admin@moviebook.com' });
    console.log('🗑️ Deleted existing admin');

    // Create new admin with proper password hashing
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@moviebook.com',
      password: 'admin123', // Will be hashed by pre-save middleware
      phone: '9999999999',
      age: 30,
      role: 'ADMIN',
      location: {
        state: 'Maharashtra',
        district: 'Mumbai'
      }
    });

    console.log('✅ Created new admin with proper password hashing');
    
    // Test the password
    const testAdmin = await User.findOne({ email: 'admin@moviebook.com' }).select('+password');
    const isValid = await testAdmin.comparePassword('admin123');
    console.log(`🔐 Password test: ${isValid ? '✅ Working' : '❌ Failed'}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

fixAdminPassword();