import mongoose from 'mongoose';

const shipmentSchema = new mongoose.Schema({
  trackingId:  { type: String, required: true, unique: true },
  origin:      { address: String, lat: Number, lng: Number },
  destination: { address: String, lat: Number, lng: Number },
  status:      { type: String, enum: ['pending', 'in-transit', 'delivered', 'exception'], default: 'pending' },
  items:       [{ name: String, quantity: Number, weight: Number }],
  assignedTo:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vehicle:     { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  timeline:    [{ status: String, timestamp: { type: Date, default: Date.now }, location: String }],
  estimatedDelivery: Date,
}, { timestamps: true });

export default mongoose.model('Shipment', shipmentSchema);
