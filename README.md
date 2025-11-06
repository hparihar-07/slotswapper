# 🕒 SlotSwapper — A Peer-to-Peer Time-Slot Swapping App

SlotSwapper is a full-stack application that allows users to manage their schedules and swap busy time slots with others in real-time.  
It’s built to demonstrate **data modeling**, **API logic**, and **frontend state management** in a clean and modern stack.

---

## 🚀 Tech Stack

### **Frontend**
- React + Vite  
- Tailwind CSS  
- Zustand (for auth state)  
- React Query (for API data management)  
- Axios (for backend communication)

### **Backend**
- Node.js + Express  
- MongoDB (Mongoose ODM)  
- JWT Authentication  
- RESTful APIs

---

## 🧩 Core Features

### 🔐 Authentication
- Sign up, log in, and log out.
- JWT token-based session management.
- Protected routes for authenticated users.

### 🗓️ Event Management
- Create, view, and delete events.
- Mark events as `BUSY` or `SWAPPABLE`.

### 🔁 Slot Swapping Logic
- View all **swappable slots** posted by others.
- Request a swap between your slot and another user’s slot.
- Accept or reject incoming swap requests.
- Upon acceptance, both users’ slot owners are swapped in the database.

### 💬 Requests
- View all incoming and outgoing swap requests.
- Respond (Accept / Reject) in one click.

### 🧭 Additional UX
- Navbar with auth-aware links.
- Protected routes.
- Loading and error states.
- Fully responsive Tailwind UI.

---

## 🗃️ Folder Structure
```
SlotSwapper/
│
├── backend/ # Express + MongoDB backend
│ ├── src/
│ │ ├── models/ # Mongoose models (User, Event, SwapRequest)
│ │ ├── routes/ # Route controllers
│ │ └── server.js # Express entry point
│ └── package.json
│
├── frontend/ # React + Vite frontend
│ ├── src/
│ │ ├── api/axiosClient.js
│ │ ├── components/
│ │ ├── pages/
│ │ ├── store/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── .env # Contains VITE_API_URL
│ └── package.json
│
└── README.md
```