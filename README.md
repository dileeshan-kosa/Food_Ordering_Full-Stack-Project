
# 🍔 Food Deliveriya

## 1. Project Overview
Food Deliveriya is a modern, full-stack eCommerce food ordering application designed to provide a seamless experience for both customers and restaurant administrators. Built with a React frontend and a robust Node.js/Firebase backend, the application features secure authentication, persistent real-time cart management, and enterprise-grade payment processing using Stripe webhooks to guarantee successful order fulfillment.

## 2. Key Features
* **Dual Interfaces:** Dedicated customer storefront for browsing/ordering and a protected Admin Dashboard for managing inventory, orders, and users.
* **Persistent Cart System:** Firestore-backed nested collections ensure user carts remain synchronized across sessions and devices.
* **Secure Payment Pipeline:** Full Stripe integration. Orders are only generated and carts cleared asynchronously after Stripe webhooks verify a successful payment.
* **Robust Authentication:** Firebase Auth paired with custom backend JWT verification to securely identify users and protect API routes.
* **Dynamic UI & Animations:** Fully responsive design built with TailwindCSS and Material UI, enhanced by fluid framer-motion transitions and Swiper carousels.
* **State Management:** Centralized global state using Redux for carts, user sessions, and global UI alerts.

## 3. System Architecture & User Flow
Food Deliveriya operates on a serverless backend architecture utilizing Firebase Cloud Functions to run an Express API. The frontend communicates with Firebase Auth for identity management, which then mints tokens validated by the Express backend to interact securely with the Firestore NoSQL database and the Stripe Payment Gateway. 

![System Architecture Diagram](./systemDiagrams.png) 

---
## User Flow Diagram
---
![User Flow Diagram](./UserFlow.png) 

## 4. Tech Stack

**Frontend (Client)**
* **Core:** React 18, React Router v6
* **State:** Redux (`react-redux` v8)
* **Styling:** TailwindCSS, Material UI (MUI v5)
* **Animations & UI:** Framer Motion, Swiper, CoreUI ChartJS
* **API Client:** Axios
* **Auth:** Firebase Authentication

**Backend (Server)**
* **Core:** Node.js 18, Express.js
* **Hosting/Serverless:** Firebase Cloud Functions
* **Database:** Firebase Firestore (NoSQL)
* **Security:** Firebase Admin SDK, CORS, Dotenv
* **Payments:** Stripe API

## 5. Project Structure

```text
├── client/                     # React Frontend
│   ├── public/                 # Static assets and local images
│   └── src/
│       ├── animations/         # Framer motion variants
│       ├── api/                # Axios API call configurations
│       ├── assets/             # CSS, Icons, and local images
│       ├── components/         # Reusable UI components (Cart, Alerts, Dashboard widgets)
│       ├── config/             # Firebase frontend configuration
│       ├── containers/         # Main view layouts (Main, Login, Dashboard)
│       ├── context/            # Redux actions and reducers
│       └── utils/              # Helper functions and static data (styles.js)
│
└── server/                     # Backend API
    └── functions/              # Firebase Cloud Functions root
        ├── routes/             # Express API routes (products, users)
        ├── index.js            # Express server and webhook entry point
        └── .env                # Secret keys (Stripe, Firebase Admin)

```

## 6\. Local Setup & Installation

### Prerequisites

  * Node.js (v18 recommended)
  * A Firebase Project (with Firestore, Storage, and Auth enabled)
  * A Stripe Developer Account

### Backend Setup

1.  Navigate to the functions directory: `cd server/functions`
2.  Install dependencies: `npm install`
3.  Create a `.env` file and add your Stripe API keys.
4.  Add your Firebase `serviceAccountKey.json` to the functions folder.
5.  Start the Firebase emulator: `npm run serve`

### Frontend Setup

1.  Navigate to the client directory: `cd client`
2.  Install dependencies: `npm install`
3.  Update `src/config/firebase.config.js` with your Firebase project credentials.
4.  Start the development server: `npm start`

## 7\. Future Enhancements

## 8. Future Enhancements

* **AI-Powered Recommendations:** Leverage user order history and browsing behavior to train a machine learning model that provides personalized food suggestions, increasing customer engagement.
* **Visual Order Tracking Pipeline:** Build a dynamic, customer-facing UI with a live progress bar (Placed ➔ Preparing ➔ Quality Check ➔ Out for Delivery) triggered directly by admin state changes.
* **Real-time Driver Tracking:** Implement Socket.io or Firebase listeners for live GPS delivery tracking once an order leaves the kitchen.
* **Push Notifications:** Integrate Firebase Cloud Messaging (FCM) to send real-time alerts to customers on their devices when their order status updates.
* **Ratings & Reviews System:** Allow verified customers to rate items and leave feedback, dynamically updating product popularity and sorting on the storefront.
* **Advanced RBAC:** Expand Role-Based Access Control to support intermediate administrative roles (e.g., separating "Kitchen Staff" views from "System Admin" financial views).
* **Advanced Admin Analytics:** Expand the current dashboard's ChartJS implementation to include deep metrics like monthly revenue trends, peak order times, and top-selling categories.

-----

## 🧑‍💻 Author

* [Dileeshan Kosala](https://github.com/dileeshan-kosa)

```
---