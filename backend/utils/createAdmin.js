const User = require('../models/User');

const createDefaultAdmin = async () => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@moviebook.com' });
    if (existingAdmin) {
      console.log('👑 Admin user already exists');
      return;
    }

    // Create default admin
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

    console.log('✅ Default admin created successfully');
    console.log('📧 Email: admin@moviebook.com');
    console.log('🔑 Password: admin123');
  } catch (error) {
    console.error('❌ Error creating default admin:', error.message);
  }
};

module.exports = createDefaultAdmin;