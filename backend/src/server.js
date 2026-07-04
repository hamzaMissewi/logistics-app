import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import http from 'http';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] } });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/logistics')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

io.on('connection', (socket) => {
  console.log('Tracker connected:', socket.id);
  socket.on('location-update', (data) => {
    io.emit('vehicle-location', data);
  });
  socket.on('disconnect', () => console.log('Tracker disconnected:', socket.id));
});

import authRoutes from './routes/auth.js';
import routeRoutes from './routes/routes.js';
import trackingRoutes from './routes/tracking.js';
import supplyChainRoutes from './routes/supplyChain.js';

app.use('/api/auth', authRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/tracking', trackingRoutes);
app.use('/api/supply-chain', supplyChainRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log(`Logistics API on port ${PORT}`));
