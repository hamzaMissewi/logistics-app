import { useState, useEffect } from 'react';
import api from '../api/axios.js';

export default function SupplyChain() {
  const [shipments, setShipments] = useState([]);
  const [trackingId, setTrackingId] = useState('');
  const [tracked, setTracked] = useState(null);

  useEffect(() => { api.get('/supply-chain').then(r => setShipments(r.data)); }, []);

  const createShipment = async () => {
    const { data } = await api.post('/supply-chain', {
      origin: { address: 'Warehouse A' },
      destination: { address: 'Customer B' },
      items: [{ name: 'Package', quantity: 1, weight: 5 }],
    });
    setShipments([data, ...shipments]);
  };

  const updateStatus = async (id, status) => {
    const { data } = await api.put(`/supply-chain/${id}/status`, { status, location: 'Transit Hub' });
    setShipments(shipments.map(s => s._id === id ? data : s));
  };

  const trackShipment = async () => {
    if (!trackingId) return;
    try {
      const { data } = await api.get(`/supply-chain/${trackingId}/track`);
      setTracked(data);
    } catch { setTracked(null); }
  };

  return (
    <div className="container">
      <h2 className="page-title">Supply Chain Pipeline</h2>

      <div className="flex" style={{ marginBottom: 20 }}>
        <button className="btn btn-primary" onClick={createShipment}>Create Test Shipment</button>
        <div className="flex" style={{ marginLeft: 'auto' }}>
          <input className="input" placeholder="Tracking ID" value={trackingId} onChange={e => setTrackingId(e.target.value)} style={{ width: 200 }} />
          <button className="btn btn-secondary" onClick={trackShipment}>Track</button>
        </div>
      </div>

      {tracked && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ marginBottom: 8 }}>Shipment {tracked.trackingId}</h3>
          <p>Status: <strong>{tracked.status}</strong></p>
          <p>From: {tracked.origin?.address} → To: {tracked.destination?.address}</p>
          <div style={{ marginTop: 8 }}>
            {tracked.timeline?.map((t, i) => (
              <div key={i} className="flex" style={{ fontSize: 13, color: '#64748b' }}>
                <span>{new Date(t.timestamp).toLocaleString()}</span>
                <span>—</span>
                <span>{t.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr auto auto', gap: 12, padding: '12px 0', fontWeight: 700, color: '#64748b', borderBottom: '2px solid #e2e8f0' }}>
          <span>Tracking ID</span>
          <span>From</span>
          <span>Status</span>
          <span>Items</span>
          <span>Action</span>
        </div>
        {shipments.map(s => (
          <div key={s._id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr auto auto', gap: 12, padding: '12px 0', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
            <span style={{ fontFamily: 'monospace' }}>{s.trackingId}</span>
            <span style={{ fontSize: 13 }}>{s.origin?.address}</span>
            <span style={{ color: s.status === 'delivered' ? '#059669' : s.status === 'exception' ? '#ef4444' : '#2563eb', fontWeight: 600 }}>{s.status}</span>
            <span style={{ fontSize: 13 }}>{s.items?.length || 0}</span>
            {s.status === 'pending' && <button className="btn btn-primary" style={{ fontSize: 12 }} onClick={() => updateStatus(s._id, 'in-transit')}>Dispatch</button>}
            {s.status === 'in-transit' && <button className="btn btn-secondary" style={{ fontSize: 12 }} onClick={() => updateStatus(s._id, 'delivered')}>Deliver</button>}
            {(s.status === 'delivered' || s.status === 'exception') && <span style={{ fontSize: 12, color: '#94a3b8' }}>—</span>}
          </div>
        ))}
        {shipments.length === 0 && <p style={{ color: '#94a3b8', padding: 20, textAlign: 'center' }}>No shipments in pipeline</p>}
      </div>
    </div>
  );
}
