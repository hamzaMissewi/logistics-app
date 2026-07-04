import { Router } from 'express';
import Vehicle from '../models/Vehicle.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/vehicles', protect, async (req, res) => {
  const vehicles = await Vehicle.find().populate('driver', 'name email');
  res.json(vehicles);
});

router.put('/vehicles/:id/location', protect, async (req, res) => {
  const { lat, lng } = req.body;
  const vehicle = await Vehicle.findByIdAndUpdate(
    req.params.id,
    { location: { lat, lng }, lastSeen: new Date() },
    { new: true }
  );
  res.json(vehicle);
});

router.get('/vehicles/:id/history', protect, async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  // In production, query a separate location log collection
  res.json({ message: 'Location history endpoint', vehicle });
});

export default router;
