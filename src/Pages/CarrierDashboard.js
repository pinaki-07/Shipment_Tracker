import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { shipmentAPI, bidAPI, trackingAPI } from '../Services/api';
import './CarrierDashboard.css';

function CarrierDashboard() {
  const navigate = useNavigate();
  const [shipments, setShipments] = useState([]);
  const [bidInputs, setBidInputs] = useState({});
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const name = localStorage.getItem('name') || 'Carrier';

  useEffect(() => { fetchOpen(); }, []);

  const fetchOpen = async () => {
    try {
      const res = await shipmentAPI.getOpen();
      setShipments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const placeBid = async (shipmentId) => {
    const price = bidInputs[shipmentId];
    if (!price) return;
    try {
      await bidAPI.place({ shipmentId, quotedPrice: parseFloat(price) });
      setMsg('Bid placed successfully!');
      setTimeout(() => setMsg(''), 3000);
      setBidInputs(prev => ({ ...prev, [shipmentId]: '' }));
    } catch (err) {
      setMsg('Failed to place bid');
    }
  };

  const sendLocation = async (shipmentId) => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        await trackingAPI.sendLocation({
          shipmentId,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        });
        setMsg('Location sent!');
        setTimeout(() => setMsg(''), 3000);
      } catch (err) {
        setMsg('Failed to send location');
      }
    }, () => {
      setMsg('Location access denied');
    });
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="carrier-page">
      <nav className="dash-nav">
        <div className="brand">🚛 Shipment Tracker</div>
        <div className="nav-right">
          <span className="welcome">Hi, {name}</span>
          <span className="role-pill carrier-pill">Carrier</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="carrier-body">
        <div className="section-hd">
          <span>Available loads</span>
          <button className="refresh-btn" onClick={fetchOpen}>Refresh</button>
        </div>

        {msg && <div className="msg-bar">{msg}</div>}

        <div className="filter-row">
          {['All loads','Delhi NCR','Mumbai','Bengaluru','Heavy'].map(f => (
            <button key={f} className="filter-chip">{f}</button>
          ))}
        </div>

        {loading ? (
          <div className="loading">Loading available loads...</div>
        ) : shipments.length === 0 ? (
          <div className="empty">No open shipments available right now.</div>
        ) : (
          shipments.map(s => (
            <div key={s.id} className="job-card">
              <div className="job-top">
                <div>
                  <div className="job-route">{s.origin} → {s.destination}</div>
                  <div className="job-meta">
                    <span>📦 {s.cargoWeight}kg · {s.cargoType}</span>
                    <span>💰 Budget ₹{s.budget?.toLocaleString()}</span>
                  </div>
                </div>
                <div className="job-budget">₹{s.budget?.toLocaleString()}</div>
              </div>
              <div className="bid-area">
                <input
                  type="number"
                  placeholder="Your bid amount (₹)"
                  className="bid-input"
                  value={bidInputs[s.id] || ''}
                  onChange={e => setBidInputs(prev => ({
                    ...prev, [s.id]: e.target.value
                  }))}
                />
                <button
                  className="bid-btn"
                  onClick={() => placeBid(s.id)}
                >
                  Place bid
                </button>
                <button
                  className="loc-btn"
                  onClick={() => sendLocation(s.id)}
                >
                  Send location
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CarrierDashboard;