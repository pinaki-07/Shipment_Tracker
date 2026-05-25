# 🚛 Shipment Tracker — Real-Time Logistics Marketplace

A full-stack logistics marketplace platform built with **Spring Boot** and **React.js**, enabling shippers to post freight loads, carriers to bid on them, and customers to track shipments in real-time using WebSocket technology.

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [WebSocket Architecture](#websocket-architecture)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Author](#author)

---

## 🎯 About the Project

Shipment Tracker is a dual-sided logistics marketplace that solves two major problems in the freight industry:

1. **Shippers** struggle to find reliable carriers quickly
2. **End customers** have no visibility into their shipment location

This platform connects shippers and carriers through a bidding system and provides real-time GPS tracking via WebSockets.

---

## ✨ Features

### Shipper
- ✅ Register and login with JWT authentication
- ✅ Post new shipment with origin, destination, cargo details
- ✅ View all bids received from carriers
- ✅ Accept best bid — automatically rejects all others
- ✅ Track shipment live on map

### Carrier
- ✅ Browse all open shipment loads
- ✅ Place competitive bids
- ✅ Send real-time GPS location updates
- ✅ Update delivery status

### Customer
- ✅ Track shipment using tracking ID
- ✅ View live truck location on map
- ✅ See delivery progress steps
- ✅ No login required for tracking

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| Java 21 | Core programming language |
| Spring Boot 4.x | Backend framework |
| Spring Security | JWT authentication |
| Spring WebSocket | Real-time GPS tracking |
| Spring Data JPA | Database ORM |
| MySQL | Primary database |
| JWT (jjwt 0.11.5) | Token based auth |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React.js | UI framework |
| React Router | Page navigation |
| Axios | HTTP client |
| Leaflet Maps | Live tracking map |
| STOMP.js | WebSocket client |
| SockJS | WebSocket fallback |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│           React Frontend                 │
│  Landing → Login → Dashboard → Tracking  │
└──────────────┬──────────────────────────┘
               │ REST APIs + WebSocket
┌──────────────▼──────────────────────────┐
│         Spring Boot Backend              │
│  Auth → Shipment → Bid → Tracking        │
└──────────────┬──────────────────────────┘
               │ JPA
┌──────────────▼──────────────────────────┐
│              MySQL Database              │
│  users, shipments, bids, location_pings  │
└─────────────────────────────────────────┘
```

### WebSocket Flow
```
Carrier sends GPS ping
        ↓
POST /api/track/location
        ↓
Spring Boot receives ping
        ↓
Saves to DB + Broadcasts to WebSocket topic
        ↓
/topic/track/{shipmentId}
        ↓
Shipper/Customer sees live truck on map
```

---

## 🚀 Getting Started

### Prerequisites
- Java 21
- MySQL 8.x
- Node.js 18+
- Maven 3.x

### Backend Setup

**Step 1 — Clone the repository**
```bash
git clone https://github.com/yourusername/shipment-tracker.git
cd shipment-tracker
```

**Step 2 — Create MySQL database**
```sql
CREATE DATABASE shipment_db;
```

**Step 3 — Configure application.properties**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/shipment_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
jwt.secret=YOUR_SECRET_KEY_MIN_32_CHARS
jwt.expiration=86400000
server.port=8080
```

**Step 4 — Run Spring Boot**
```bash
mvn spring-boot:run
```

Backend runs on → http://localhost:8080

### Frontend Setup

**Step 1 — Go to frontend folder**
```bash
cd shipment-tracker-ui
```

**Step 2 — Install dependencies**
```bash
npm install
```

**Step 3 — Run React app**
```bash
npm start
```

Frontend runs on → http://localhost:3000

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/register | Register user | Public |
| POST | /api/auth/login | Login user | Public |

### Shipments
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/shipments/create | Create shipment | Shipper |
| GET | /api/shipments/open | Get open shipments | Carrier |
| GET | /api/shipments/mine | Get my shipments | Shipper |
| PUT | /api/shipments/{id}/status | Update status | Authenticated |

### Bids
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/bids/place | Place a bid | Carrier |
| GET | /api/bids/shipment/{id} | Get bids | Shipper |
| PUT | /api/bids/{id}/accept | Accept bid | Shipper |

### Tracking
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/track/{trackingId} | Track shipment | Public |
| POST | /api/track/location | Send GPS ping | Carrier |
| GET | /api/track/location/{id} | Get last location | Public |

---

## 🔌 WebSocket Architecture

The real-time tracking uses **STOMP over WebSocket**:

```
WebSocket Endpoint: ws://localhost:8080/ws

Subscribe to track shipment:
/topic/track/{shipmentId}

Send GPS location:
POST /api/track/location
{
  "shipmentId": 1,
  "latitude": 28.6139,
  "longitude": 77.2090
}
```

No polling needed — server pushes location updates instantly to all subscribed clients!

---

## 📊 Database Schema

```
users
├── id (PK)
├── fullName
├── email (unique)
├── password (encrypted)
└── role (SHIPPER/CARRIER)

shipments
├── id (PK)
├── origin
├── destination
├── cargoWeight
├── cargoType
├── budget
├── status (OPEN/AWAITING_PICKUP/IN_TRANSIT/DELIVERED)
├── trackingId (unique UUID)
├── shipper_id (FK → users)
└── assigned_carrier_id (FK → users)

bids
├── id (PK)
├── quotedPrice
├── status (PENDING/ACCEPTED/REJECTED)
├── carrier_id (FK → users)
└── shipment_id (FK → shipments)

location_pings
├── id (PK)
├── latitude
├── longitude
├── timestamp
└── shipment_id (FK → shipments)
```

---

## 🔐 Security

- JWT token based authentication
- Stateless session management
- Role based access control
- CORS configured for React frontend
- Passwords encrypted with BCrypt

---

## 📁 Project Structure

```
shipment-tracker/
├── src/main/java/com/example/demo/
│   ├── configuration/
│   │   ├── SecurityConfig.java
│   │   ├── JwtFilter.java
│   │   ├── WebSocketConfig.java
│   │   └── CorsConfig.java
│   ├── Entities/
│   │   ├── User.java
│   │   ├── Shipment.java
│   │   ├── Bid.java
│   │   └── LocationPing.java
│   ├── enums/
│   │   ├── Role.java
│   │   ├── ShipmentStatus.java
│   │   └── BidStatus.java
│   ├── repository/
│   ├── service/
│   ├── controller/
│   ├── dto/
│   └── util/
│       └── JwtUtil.java
│
└── shipment-tracker-ui/
    ├── src/
    │   ├── Pages/
    │   │   ├── LandingPage.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── ShipperDashboard.js
    │   │   ├── CarrierDashboard.js
    │   │   └── TrackingPage.js
    │   ├── Services/
    │   │   ├── api.js
    │   │   └── websocket.js
    │   └── App.js
    └── package.json
```

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 📝 Internship Project

This project was built as part of the **Infotact Technical Internship Program**
focusing on Java Spring Boot microservices and React.js frontend development.

---

⭐ Star this repo if you found it helpful!