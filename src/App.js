import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ShipperDashboard from './Pages/ShipperDashboard';
import CarrierDashboard from './Pages/CarrierDashboard';
import TrackingPage from './Pages/TrackingPage';

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');
  if (!token) return <Navigate to="/login" />;
  if (role && userRole !== role) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/track/:trackingId" element={<TrackingPage />} />
        <Route path="/shipper" element={
          <PrivateRoute role="SHIPPER">
            <ShipperDashboard />
          </PrivateRoute>
        }/>
        <Route path="/carrier" element={
          <PrivateRoute role="CARRIER">
            <CarrierDashboard />
          </PrivateRoute>
        }/>
      </Routes>
    </Router>
  );
}

export default App;