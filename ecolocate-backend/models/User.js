import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true }, // stored as bcrypt hash
  role: {
    type: String,
    enum: ['consumer', 'provider', 'admin'],
    default: 'consumer',
  },
  ecoPoints: { type: Number, default: 0 },
  devicesRecycled: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('User', userSchema);