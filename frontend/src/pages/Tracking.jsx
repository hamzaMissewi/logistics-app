import { useState, useEffect } from 'react';
import api from '../api/axios.js';

export default function Tracking() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => { api.get('/tracking/vehicles').then(r => setVehicles(r.data)); }, []);

  return (
    <div className="container">
      <h2 className="page-title">Real-Time Tracking</h2>
      <div className="card">
        <div className="grid" style={{ gap: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, padding: '12px 0', fontWeight: 700, color: '#64748b', borderBottom: '2px solid #e2e8f0' }}>
            <span>Vehicle</span>
            <span>Type</span>
            <span>Status</span>
            <span>Location</span>
          </div>
          {vehicles.map(v => (
            <div key={v._id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12, padding: '12px 0', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
              <span><strong>{v.plate}</strong><br /><span style={{ fontSize: 12, color: '#64748b' }}>Driver: {v.driver?.name || 'Unassigned'}</span></span>
              <span>{v.type}</span>
              <span style={{ color: v.status === 'en-route' ? '#059669' : v.status === 'maintenance' ? '#ef4444' : '#64748b', fontWeight: 600 }}>{v.status}</span>
              <span style={{ fontSize: 13 }}>{v.location?.lat?.toFixed(4)}, {v.location?.lng?.toFixed(4)}</span>
            </div>
          ))}
          {vehicles.length === 0 && <p style={{ color: '#94a3b8', padding: 20, textAlign: 'center' }}>No vehicles tracked yet</p>}
        </div>
      </div>
    </div>
  );
}
