import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import RoutePlanner from './pages/RoutePlanner.jsx';
import Tracking from './pages/Tracking.jsx';
import SupplyChain from './pages/SupplyChain.jsx';

function NavBar() {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <nav className="navbar">
      <h2>LogiTrack</h2>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/routes">Routes</Link>
        <Link to="/tracking">Tracking</Link>
        <Link to="/supply-chain">Supply Chain</Link>
        <span style={{ margin: '0 12px', color: '#64748b' }}>{user.name}</span>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function Guest({ children }) {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/dashboard" />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavBar />
        <Routes>
          <Route path="/login" element={<Guest><Login /></Guest>} />
          <Route path="/register" element={<Guest><Register /></Guest>} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/routes" element={<Protected><RoutePlanner /></Protected>} />
          <Route path="/tracking" element={<Protected><Tracking /></Protected>} />
          <Route path="/supply-chain" element={<Protected><SupplyChain /></Protected>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
