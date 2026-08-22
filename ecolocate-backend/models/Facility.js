import mongoose from 'mongoose';

const facilitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    phone: { type: String, required: true, trim: true },
    openingHours: { type: String, required: true, trim: true },
    acceptedDevices: { type: [String], default: [] },

    // Only the Admin Panel is allowed to change this after creation.
    // New facilities always start as PENDING - the provider app never sets this.
    verificationStatus: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED'],
      default: 'PENDING',
    },
  },
  {
    // Adds createdAt and updatedAt automatically, as the doc's model expects.
    timestamps: true,
  }
);

export default mongoose.model('Facility', facilitySchema);
