import mongoose from 'mongoose';
import User from './models/User.js';
import Role from './models/Role.js';
import dotenv from 'dotenv';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cms_owner');
    console.log('✅ Connected for seeding');

    // Create Admin Role
    const adminRole = await Role.findOneAndUpdate(
      { name: 'Admin' },
      { name: 'Admin', description: 'Full system access', isSystem: true, permissions: [{ module: 'All', actions: ['*'] }] },
      { upsert: true, new: true }
    );

    // Create Admin User
    const adminUser = await User.findOneAndUpdate(
      { email: 'admin@buildnova.com' },
      { 
        name: 'Arun Kumar', 
        email: 'admin@buildnova.com', 
        password: 'password123', 
        role: 'Admin',
        status: 'Active'
      },
      { upsert: true, new: true }
    );

    console.log('🚀 Seeding complete: Admin user created (admin@buildnova.com / password123)');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seed();
