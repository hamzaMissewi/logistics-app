import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  origin:    { address: String, lat: Number, lng: Number },
  destination: { address: String, lat: Number, lng: Number },
  waypoints: [{ address: String, lat: Number, lng: Number }],
  driver:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vehicle:   { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  status:    { type: String, enum: ['planned', 'active', 'completed', 'cancelled'], default: 'planned' },
  distance:  { type: Number, default: 0 },
  duration:  { type: Number, default: 0 },
  optimized: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Route', routeSchema);
