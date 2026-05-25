import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { shipmentAPI, bidAPI } from '../Services/api';
import './ShipperDashboard.css';

function ShipperDashboard() {
  const navigate = useNavigate();
  const [shipments, setShipments] = useState([]);
  const [bids, setBids] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    origin: '', destination: '',
    cargoWeight: '', cargoType: '', budget: ''
  });

  const name = localStorage.getItem('name') || 'Shipper';

  useEffect(() => { fetchShipments(); }, []);

  const fetchShipments = async () => {
    try {
      const res = await shipmentAPI.getMine();
      setShipments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBids = async (shipmentId) => {
    try {
      const res = await bidAPI.getForShipment(shipmentId);
      setBids(prev => ({ ...prev, [shipmentId]: res.data }));
    } catch (err) {
      console.error(err);
    }
  };

  const createShipment = async () => {
    try {
      await shipmentAPI.create({
        ...form,
        cargoWeight: parseFloat(form.cargoWeight),
        budget: parseFloat(form.budget)
      });
      setShowForm(false);
      setForm({ origin:'', destination:'', cargoWeight:'', cargoType:'', budget:'' });
      fetchShipments();
    } catch (err) {
      console.error(err);
    }
  };

  const acceptBid = async (bidId) => {
    try {
      await bidAPI.accept(bidId);
      fetchShipments();
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const statusBadge = (status) => {
    const map = {
      OPEN: 'b-open', IN_TRANSIT: 'b-transit',
      AWAITING_PICKUP: 'b-wait', DELIVERED: 'b-done'
    };
    return map[status] || 'b-done';
  };

  const stats = {
    total: shipments.length,
    transit: shipments.filter(s => s.status === 'IN_TRANSIT').length,
    open: shipments.filter(s => s.status === 'OPEN').length,
    delivered: shipments.filter(s => s.status === 'DELIVERED').length,
  };

  return (
    <div className="dash-page">
      <nav className="dash-nav">
        <div className="brand">🚛 Shipment Tracker</div>
        <div className="nav-right">
          <span className="welcome">Hi, {name}</span>
          <span className="role-pill shipper-pill">Shipper</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="dash-body">
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Total shipments</div>
            <div className="stat-val">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">In transit</div>
            <div className="stat-val transit">{stats.transit}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Open</div>
            <div className="stat-val open">{stats.open}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Delivered</div>
            <div className="stat-val delivered">{stats.delivered}</div>
          </div>
        </div>

        <div className="section-hd">
          <span>My shipments</span>
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            + New shipment
          </button>
        </div>

        {showForm && (
          <div className="form-card">
            <h3>Create new shipment</h3>
            <div className="form-grid">
              <div className="fld">
                <label>Origin city</label>
                <input placeholder="e.g. Delhi" value={form.origin}
                  onChange={e => setForm({...form, origin: e.target.value})}/>
              </div>
              <div className="fld">
                <label>Destination city</label>
                <input placeholder="e.g. Mumbai" value={form.destination}
                  onChange={e => setForm({...form, destination: e.target.value})}/>
              </div>
              <div className="fld">
                <label>Cargo weight (kg)</label>
                <input type="number" placeholder="500" value={form.cargoWeight}
                  onChange={e => setForm({...form, cargoWeight: e.target.value})}/>
              </div>
              <div className="fld">
                <label>Cargo type</label>
                <input placeholder="Electronics" value={form.cargoType}
                  onChange={e => setForm({...form, cargoType: e.target.value})}/>
              </div>
              <div className="fld">
                <label>Budget (₹)</label>
                <input type="number" placeholder="15000" value={form.budget}
                  onChange={e => setForm({...form, budget: e.target.value})}/>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-submit" onClick={createShipment}>Create shipment</button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading shipments...</div>
        ) : shipments.length === 0 ? (
          <div className="empty">No shipments yet. Create your first one!</div>
        ) : (
          shipments.map(s => (
            <div key={s.id} className="shipment-card">
              <div className="sc-top">
                <div>
                  <div className="sc-route">{s.origin} → {s.destination}</div>
                  <div className="sc-meta">
                    {s.cargoWeight}kg · {s.cargoType} · ₹{s.budget?.toLocaleString()}
                  </div>
                  <div className="sc-tid">
                    Tracking ID: <strong>{s.trackingId}</strong>
                  </div>
                </div>
                <div className="sc-right">
                  <span className={`badge ${statusBadge(s.status)}`}>
                    {s.status?.replace('_', ' ')}
                  </span>
                  {s.status === 'IN_TRANSIT' && (
                    <button className="track-btn"
                      onClick={() => navigate(`/track/${s.trackingId}`)}>
                      Track live →
                    </button>
                  )}
                </div>
              </div>

              {s.status === 'OPEN' && (
                <div className="bids-section">
                  <button className="view-bids-btn"
                    onClick={() => fetchBids(s.id)}>
                    View bids
                  </button>
                  {bids[s.id] && bids[s.id].map(bid => (
                    <div key={bid.id} className="bid-row">
                      <span className="bid-carrier">
                        {bid.carrier?.fullName}
                      </span>
                      <span className="bid-price">
                        ₹{bid.quotedPrice?.toLocaleString()}
                      </span>
                      <span className={`badge ${bid.status === 'PENDING' ? 'b-wait' : bid.status === 'ACCEPTED' ? 'b-open' : 'b-done'}`}>
                        {bid.status}
                      </span>
                      {bid.status === 'PENDING' && (
                        <button className="accept-btn"
                          onClick={() => acceptBid(bid.id)}>
                          Accept
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ShipperDashboard;