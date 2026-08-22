import mongoose from 'mongoose';

const recyclingRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  facility: { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
  deviceType: { type: String, required: true },   // e.g. "Smartphone"
  brand: { type: String },
  model: { type: String },
  condition: { type: String },                    // e.g. "Good"
  status: {
    type: String,
    enum: ['PENDING', 'APPROVED', 'REJECTED'],
    default: 'PENDING',
  },
  estimatedReward: { type: Number, required: true },
  actualReward: { type: Number, default: null },   // set when admin approves
  pickupAddress: { type: String },
  preferredPickupDate: { type: String },
  contactNumber: { type: String },
  additionalInstructions: { type: String },
}, { timestamps: true });

export default mongoose.model('RecyclingRequest', recyclingRequestSchema);