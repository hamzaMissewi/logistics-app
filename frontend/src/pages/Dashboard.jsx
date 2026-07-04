import { useState, useEffect } from 'react';
import api from '../api/axios.js';

export default function Dashboard() {
  const [routes, setRoutes] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    api.get('/routes').then(r => setRoutes(r.data));
    api.get('/supply-chain').then(r => setShipments(r.data));
    api.get('/tracking/vehicles').then(r => setVehicles(r.data));
  }, []);

  const activeRoutes = routes.filter(r => r.status === 'active').length;
  const inTransit = shipments.filter(s => s.status === 'in-transit').length;
  const onlineVehicles = vehicles.filter(v => v.status === 'en-route').length;

  return (
    <div className="container">
      <h2 className="page-title">Operations Dashboard</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="card stat-card"><h3>{activeRoutes}</h3><p>Active Routes</p></div>
        <div className="card stat-card"><h3>{inTransit}</h3><p>In Transit</p></div>
        <div className="card stat-card"><h3>{onlineVehicles}</h3><p>Vehicles En Route</p></div>
        <div className="card stat-card"><h3>{vehicles.length}</h3><p>Total Vehicles</p></div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Recent Routes</h3>
          {routes.slice(0, 5).map(r => (
            <div key={r._id} className="flex" style={{ justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
              <span>{r.name}</span>
              <span style={{ color: r.status === 'active' ? '#059669' : r.status === 'completed' ? '#6b7280' : '#2563eb' }}>{r.status}</span>
            </div>
          ))}
          {routes.length === 0 && <p style={{ color: '#94a3b8' }}>No routes yet</p>}
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Recent Shipments</h3>
          {shipments.slice(0, 5).map(s => (
            <div key={s._id} className="flex" style={{ justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
              <span style={{ fontFamily: 'monospace' }}>{s.trackingId}</span>
              <span style={{ color: s.status === 'delivered' ? '#059669' : s.status === 'exception' ? '#ef4444' : '#2563eb' }}>{s.status}</span>
            </div>
          ))}
          {shipments.length === 0 && <p style={{ color: '#94a3b8' }}>No shipments yet</p>}
        </div>
      </div>
    </div>
  );
}
