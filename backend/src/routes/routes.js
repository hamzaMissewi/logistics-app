import { Router } from 'express';
import Route from '../models/Route.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, async (req, res) => {
  const routes = await Route.find()
    .populate('driver', 'name email')
    .populate('vehicle', 'plate type')
    .sort({ createdAt: -1 });
  res.json(routes);
});

router.post('/', protect, async (req, res) => {
  const route = await Route.create({ ...req.body });
  res.status(201).json(route);
});

router.put('/:id', protect, async (req, res) => {
  const route = await Route.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(route);
});

router.post('/:id/optimize', protect, async (req, res) => {
  const route = await Route.findById(req.params.id);
  if (!route) return res.status(404).json({ message: 'Route not found' });
  // Mock optimization — reorder waypoints by proximity
  const points = [route.origin, ...route.waypoints, route.destination];
  const optimized = points.sort((a, b) => (a.lat - b.lat) + (a.lng - b.lng));
  route.waypoints = optimized.slice(1, -1);
  route.optimized = true;
  route.distance = Math.floor(Math.random() * 500) + 10;
  route.duration = Math.floor(route.distance * 1.5);
  await route.save();
  res.json(route);
});

export default router;
