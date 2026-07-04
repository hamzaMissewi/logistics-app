import { useState, useEffect } from 'react';
import api from '../api/axios.js';

export default function RoutePlanner() {
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState({ name: '', origin: '', destination: '' });

  useEffect(() => { api.get('/routes').then(r => setRoutes(r.data)); }, []);

  const createRoute = async (e) => {
    e.preventDefault();
    if (!form.name || !form.origin || !form.destination) return;
    const { data } = await api.post('/routes', {
      name: form.name,
      origin: { address: form.origin, lat: 0, lng: 0 },
      destination: { address: form.destination, lat: 0, lng: 0 },
    });
    setRoutes([data, ...routes]);
    setForm({ name: '', origin: '', destination: '' });
  };

  const optimize = async (id) => {
    const { data } = await api.post(`/routes/${id}/optimize`);
    setRoutes(routes.map(r => r._id === id ? data : r));
  };

  const updateStatus = async (id, status) => {
    await api.put(`/routes/${id}`, { status });
    setRoutes(routes.map(r => r._id === id ? { ...r, status } : r));
  };

  return (
    <div className="container">
      <h2 className="page-title">Route Planner</h2>

      <form onSubmit={createRoute} className="card" style={{ marginBottom: 24 }}>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr auto', gap: 12, alignItems: 'end' }}>
          <input className="input" placeholder="Route Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" placeholder="Origin Address" value={form.origin} onChange={e => setForm({ ...form, origin: e.target.value })} required />
          <input className="input" placeholder="Destination Address" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} required />
          <button className="btn btn-primary" type="submit">Create</button>
        </div>
      </form>

      <div className="card">
        <div className="grid" style={{ gap: 0 }}>
          {routes.map(r => (
            <div key={r._id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto auto', gap: 12, padding: '12px 0', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <strong>{r.name}</strong>
                <p style={{ fontSize: 13, color: '#64748b' }}>{r.origin?.address} → {r.destination?.address}</p>
              </div>
              <span>{r.distance ? `${r.distance} km` : '—'}</span>
              <span style={{
                color: r.status === 'active' ? '#059669' : r.status === 'completed' ? '#6b7280' : r.status === 'planned' ? '#2563eb' : '#ef4444',
                fontWeight: 600,
              }}>{r.status}</span>
              {!r.optimized && <button className="btn btn-secondary" style={{ fontSize: 12 }} onClick={() => optimize(r._id)}>Optimize</button>}
              {r.optimized && <span style={{ fontSize: 12, color: '#059669' }}>Optimized</span>}
              {r.status === 'planned' && <button className="btn btn-primary" style={{ fontSize: 12 }} onClick={() => updateStatus(r._id, 'active')}>Start</button>}
              {r.status === 'active' && <button className="btn btn-secondary" style={{ fontSize: 12 }} onClick={() => updateStatus(r._id, 'completed')}>Complete</button>}
            </div>
          ))}
          {routes.length === 0 && <p style={{ color: '#94a3b8', padding: 20, textAlign: 'center' }}>No routes planned yet</p>}
        </div>
      </div>
    </div>
  );
}
