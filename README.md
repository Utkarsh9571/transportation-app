# AageTak — Logistics Marketplace (MVP)

AageTak is a full-stack logistics marketplace that connects **Transporters** (who post loads) with **Drivers** (who bid and fulfill trips).

This repository contains a **working MVP with a secure backend**, focusing on the **core marketplace engine** rather than full production features.

---

## 🎯 What’s Built (Current System)

### 🔐 Authentication & Security

* JWT-based authentication (7-day expiry)
* Password hashing using bcrypt
* Protected API routes via middleware
* Role-based authorization (Driver / Transporter)

---

### 🚛 Core Marketplace Flow (Fully Working)

#### Transporter

* Create load (pickup, drop, price, weight)
* View own loads
* View driver bids
* Select driver

#### Driver

* View available loads (filtered)
* Place bid (no duplicates allowed)
* View assigned trips
* Start trip → Complete trip

---

### 🔄 Trip Lifecycle (State Machine)

```
open → assigned → in_progress → completed
```

* Controlled entirely from backend
* Enforced with authorization checks

---

### 🧠 Data Ownership (Important)

* Loads are tied to `transporterId`
* Drivers only see:

  * open loads
  * their assigned trips
* Transporters only see their own loads

👉 No shared/global data — proper multi-user isolation

---

### ⚙️ Backend APIs

**Auth**

* `POST /api/auth/register`
* `POST /api/auth/login`

**Loads**

* `POST /api/loads/create`
* `GET /api/loads?role=&userId=`
* `POST /api/loads/bid/:id`
* `POST /api/loads/select/:id`
* `POST /api/loads/start/:id`
* `POST /api/loads/complete/:id`

---

## 🛠️ Tech Stack

### Frontend

* React Native (Expo)
* React Navigation
* Context API
* AsyncStorage

### Backend

* Node.js + Express
* MongoDB (Mongoose)
* JWT Authentication

---

## 📊 Current Status

### ✅ Completed (MVP Core)

* Authentication (JWT + bcrypt)
* Role-based system
* Load posting
* Bidding system
* Driver selection
* Trip lifecycle
* Backend integration
* Mobile testing (Expo)

---

### ⚠️ Not Implemented Yet (Planned Features)

These are intentionally **not built in MVP**:

* Live GPS tracking
* Push notifications
* Payment / wallet system
* Chat system
* KYC verification
* Rating system
* Advanced search/filtering

---

## 💣 High Complexity / High Cost Areas

The following features are the **most expensive and technically complex** in this system:

### 1. Real-time Tracking

* Continuous GPS updates
* Background location handling
* High API + server load

### 2. Geo-based Matching

* Nearby driver detection (50–100 km radius)
* Real-time location queries

### 3. Payments & Wallet

* Gateway integration
* Transaction handling
* Refunds / disputes

### 4. Real-time Notifications

* Targeted delivery (nearby drivers)
* Scaling push systems

### 5. Chat System

* WebSocket infrastructure
* Message delivery guarantees

👉 These are deferred intentionally to keep MVP lean and test core flow first.

---

## 🚥 Getting Started

### Backend

```bash
cd backend
npm install
```

Create `.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret
```

Run:

```bash
npm run dev
```

---

### Frontend

```bash
cd AageTak
npm install
npx expo start
```

Use Expo Go to run on mobile.

---

## 📁 Project Structure

```
root/
├── AageTak/        # React Native App
│   └── src/
├── backend/        # Express API
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
└── README.md
```

---

## 🧠 Development Approach

This project is built with a **phased approach**:

* Phase 1 → Core marketplace logic (DONE)
* Phase 2 → Security & ownership (DONE)
* Phase 3 → Product experience (IN PROGRESS)
* Phase 4 → Scale features (tracking, payments, etc.)

---

## 📌 Summary

This is not a UI-focused app yet.

It is a **backend-driven logistics system MVP** that proves:

* marketplace logic
* secure multi-user architecture
* scalable foundation

---

## 🤝 Notes

Built as part of a collaborative exploration for a logistics product.

Focus is on **system correctness, scalability, and cost awareness** rather than early over-engineering.
