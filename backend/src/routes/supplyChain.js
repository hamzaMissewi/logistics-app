import { Router } from 'express';
import Shipment from '../models/Shipment.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, async (req, res) => {
  const shipments = await Shipment.find()
    .populate('assignedTo', 'name email')
    .populate('vehicle', 'plate type')
    .sort({ createdAt: -1 });
  res.json(shipments);
});

router.post('/', protect, async (req, res) => {
  const trackingId = 'SH' + Date.now().toString(36).toUpperCase();
  const shipment = await Shipment.create({ ...req.body, trackingId });
  res.status(201).json(shipment);
});

router.put('/:id/status', protect, async (req, res) => {
  const { status, location } = req.body;
  const shipment = await Shipment.findById(req.params.id);
  if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
  shipment.status = status;
  shipment.timeline.push({ status, location });
  await shipment.save();
  res.json(shipment);
});

router.get('/:trackingId/track', async (req, res) => {
  const shipment = await Shipment.findOne({ trackingId: req.params.trackingId })
    .populate('assignedTo', 'name');
  if (!shipment) return res.status(404).json({ message: 'Not found' });
  res.json(shipment);
});

export default router;
