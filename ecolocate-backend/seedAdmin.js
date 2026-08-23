import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

async function seedAdmin() {
  const { SEED_ADMIN_USERNAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, MONGODB_URI } = process.env;

  if (!SEED_ADMIN_USERNAME || !SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    console.error('Missing SEED_ADMIN_USERNAME, SEED_ADMIN_EMAIL, or SEED_ADMIN_PASSWORD in .env');
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);

  const existing = await User.findOne({ email: SEED_ADMIN_EMAIL });
  if (existing) {
    console.log('Admin user already exists with this email. No changes made.');
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await bcrypt.hash(SEED_ADMIN_PASSWORD, 10);
  const admin = await User.create({
    username: SEED_ADMIN_USERNAME,
    email: SEED_ADMIN_EMAIL,
    password: passwordHash,
    role: 'admin',
  });

  console.log('Admin user created:', admin.email);
  await mongoose.disconnect();
}

seedAdmin();