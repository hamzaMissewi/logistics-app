import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  plate:    { type: String, required: true, unique: true },
  type:     { type: String, enum: ['truck', 'van', 'car', 'forklift'], required: true },
  driver:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status:   { type: String, enum: ['idle', 'en-route', 'maintenance'], default: 'idle' },
  location: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 },
  },
}, { timestamps: true });

export default mongoose.model('Vehicle', vehicleSchema);
