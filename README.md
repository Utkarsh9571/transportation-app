# AageTak - Transportation & Logistics Platform

AageTak is a modern transportation and logistics platform designed to connect **Transporters** and **Drivers**. It streamlines the process of creating "loads," bidding on them, and managing the end-to-end trip workflow.

## 🚀 Features

- **Role-Based Access**: Specialized interfaces for Transporters and Drivers.
- **Load Management**: 
  - Transporters can create and manage cargo loads (pickup/drop locations, pricing, and weight).
  - Drivers can browse open loads in real-time.
- **Bidding System**: Drivers can place competitive bids on available loads.
- **Trip Workflow**: Full lifecycle tracking from `Open` -> `Assigned` -> `In Progress` -> `Completed`.
- **Authentication**: Secure login and registration powered by JWT and Bcrypt.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React Native with [Expo](https://expo.dev/)
- **Navigation**: React Navigation (Stack & Tab)
- **State Management**: React Context API
- **Styling**: Native components with a custom theme system

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Auth**: JSON Web Tokens (JWT)

---

## 🚥 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local or Atlas)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the template:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup (AageTak)
1. Navigate to the app directory:
   ```bash
   cd AageTak
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Use the Expo Go app on your phone or an emulator to scan the QR code.

---

## 📁 Project Structure

```text
sahil/
├── AageTak/           # Mobile Application (Expo)
│   ├── src/           # Component, Screens, Navigation
│   └── App.js         # Main Entry Point
├── backend/           # API Server (Express)
│   ├── models/        # Mongoose Data Models
│   ├── routes/        # API Endpoints
│   └── server.js      # Server Configuration
└── README.md          # Project Documentation
```

---

## 🤝 Contributing
Feel free to fork this project and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License
[ISC](https://opensource.org/licenses/ISC)
