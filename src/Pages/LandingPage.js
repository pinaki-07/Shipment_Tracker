import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="brand">
          <span className="brand-icon">🚛</span>
          <span className="brand-name">Shipment Tracker</span>
        </div>
        <div className="nav-actions">
          <button className="btn-outline" onClick={() => navigate('/login')}>
            Sign in
          </button>
          <button className="btn-primary" onClick={() => navigate('/register')}>
            Get started
          </button>
        </div>
      </nav>

      <div className="hero">
        <div className="scene">
          <div className="sky">
            <div className="cloud cloud1"></div>
            <div className="cloud cloud2"></div>
            <div className="cloud cloud3"></div>
          </div>
          <svg className="hills" viewBox="0 0 800 120">
            <ellipse cx="200" cy="120" rx="300" ry="100" fill="#a8d5a2" opacity="0.6"/>
            <ellipse cx="600" cy="120" rx="280" ry="90" fill="#8bc48a" opacity="0.5"/>
          </svg>
          <div className="highway">
            <div className="lane-marks"></div>
          </div>
          <div className="truck-wrap">
            <div className="exhaust">
              <div className="puff p1"></div>
              <div className="puff p2"></div>
              <div className="puff p3"></div>
            </div>
            <svg width="140" height="70" viewBox="0 0 140 70">
              <rect x="0" y="10" width="85" height="42" rx="6" fill="#1e3a8a"/>
              <rect x="5" y="16" width="73" height="30" rx="4" fill="#1e40af" opacity="0.6"/>
              <rect x="85" y="22" width="42" height="30" rx="5" fill="#2563eb"/>
              <rect x="89" y="26" width="34" height="20" rx="3" fill="#93c5fd" opacity="0.85"/>
              <rect x="85" y="40" width="10" height="10" rx="2" fill="#fbbf24"/>
              <circle cx="25" cy="60" r="10" fill="#111827" stroke="#6b7280" stroke-width="3"/>
              <circle cx="25" cy="60" r="4" fill="#374151"/>
              <circle cx="100" cy="60" r="10" fill="#111827" stroke="#6b7280" stroke-width="3"/>
              <circle cx="100" cy="60" r="4" fill="#374151"/>
              <circle cx="118" cy="60" r="10" fill="#111827" stroke="#6b7280" stroke-width="3"/>
              <circle cx="118" cy="60" r="4" fill="#374151"/>
            </svg>
          </div>
        </div>

        <div className="hero-text">
          <h1>Move freight smarter</h1>
          <p>Connect shippers with carriers. Bid, dispatch, and track shipments in real time across India.</p>
          <div className="feature-pills">
            <span className="fpill">🔒 Secure bidding</span>
            <span className="fpill">📍 Live tracking</span>
            <span className="fpill">⚡ Instant dispatch</span>
          </div>
          <div className="hero-btns">
            <button className="btn-primary big" onClick={() => navigate('/register')}>
              Start as Shipper
            </button>
            <button className="btn-outline big" onClick={() => navigate('/register')}>
              Join as Carrier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;