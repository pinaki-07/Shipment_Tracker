import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { shipmentAPI } from '../Services/api';
import { connectWebSocket, disconnectWebSocket } from '../Services/websocket';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './TrackingPage.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function TrackingPage() {
  const { trackingId } = useParams();
  const [shipment, setShipment] = useState(null);
  const [location, setLocation] = useState(null);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShipment();
    return () => disconnectWebSocket();
  }, [trackingId]);

  const fetchShipment = async () => {
    try {
      const res = await shipmentAPI.track(trackingId);
      setShipment(res.data);
      connectWebSocket(res.data.id, handleLocationUpdate);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationUpdate = (loc) => {
    setLocation(loc);
    setPositions(prev => [...prev, [loc.latitude, loc.longitude]]);
  };

  const steps = ['OPEN','AWAITING_PICKUP','IN_TRANSIT','DELIVERED'];
  const currentStep = shipment ? steps.indexOf(shipment.status) : 0;

  const stepLabels = ['Posted','Awaiting pickup','In transit','Delivered'];

  if (loading) return <div className="track-loading">Loading tracking info...</div>;
  if (!shipment) return <div className="track-loading">Shipment not found</div>;

  return (
    <div className="tracking-page">
      <nav className="track-nav">
        <div className="brand">🚛 Shipment Tracker</div>
        <div className="track-id-display">
          Tracking: <strong>{trackingId}</strong>
        </div>
      </nav>

      <div className="track-body">
        <div className="track-info-card">
          <div className="route-display">
            <span className="city">{shipment.origin}</span>
            <span className="arrow">→</span>
            <span className="city">{shipment.destination}</span>
          </div>
          <div className="cargo-meta">
            {shipment.cargoWeight}kg · {shipment.cargoType}
          </div>
          {shipment.assignedCarrier && (
            <div className="carrier-info">
              Carrier: <strong>{shipment.assignedCarrier.fullName}</strong>
            </div>
          )}
        </div>

        <div className="progress-bar">
          {stepLabels.map((label, i) => (
            <div key={i} className="progress-step">
              <div className={`pdot ${i < currentStep ? 'done' : i === currentStep ? 'now' : ''}`}></div>
              {i < stepLabels.length - 1 && (
                <div className={`pline ${i < currentStep ? 'done' : ''}`}></div>
              )}
              <div className="plabel">{label}</div>
            </div>
          ))}
        </div>

        <div className="live-tag">
          <span className="live-dot"></span>
          {location ? 'Live tracking active' : 'Waiting for truck location...'}
        </div>

        <div className="map-container">
          <MapContainer
            center={location ? [location.latitude, location.longitude] : [20.5937, 78.9629]}
            zoom={location ? 12 : 5}
            style={{ height: '380px', width: '100%', borderRadius: '12px' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            {location && (
              <Marker position={[location.latitude, location.longitude]}>
                <Popup>🚛 Truck is here</Popup>
              </Marker>
            )}
            {positions.length > 1 && (
              <Polyline positions={positions} color="#2563eb" weight={3} dashArray="8 4"/>
            )}
          </MapContainer>
        </div>

        {location && (
          <div className="location-info">
            <div className="loc-card">
              <div className="loc-label">Latitude</div>
              <div className="loc-val">{location.latitude.toFixed(4)}</div>
            </div>
            <div className="loc-card">
              <div className="loc-label">Longitude</div>
              <div className="loc-val">{location.longitude.toFixed(4)}</div>
            </div>
            <div className="loc-card">
              <div className="loc-label">Last update</div>
              <div className="loc-val">
                {new Date(location.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackingPage;