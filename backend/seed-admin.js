require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@moviebook.com' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      return;
    }

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@moviebook.com',
      password: 'admin123',
      phone: '9999999999',
      age: 30,
      role: 'ADMIN',
      location: {
        state: 'Maharashtra',
        district: 'Mumbai'
      }
    });

    console.log('✅ Admin user created successfully');
    console.log('📧 Email: admin@moviebook.com');
    console.log('🔑 Password: admin123');

  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

createAdmin();