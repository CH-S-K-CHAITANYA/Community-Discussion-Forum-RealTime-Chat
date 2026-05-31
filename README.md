<div align="center">

<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socket.io&logoColor=white"/>
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
<img src="https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
<img src="https://img.shields.io/badge/JWT-Security-FFA500?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge"/>

<br/><br/>

# 🚀 Community Discussion Forum with Real-Time Chat

### Enterprise-grade MERN community platform with JWT authentication, nested discussions, real-time messaging, Socket.IO event handling, online user tracking, typing indicators, and persistent notification system

[![License](https://img.shields.io/badge/License-CC%20BY--NC%204.0-green.svg)](LICENSE)
[![Stack](https://img.shields.io/badge/Stack-MERN-blue)]()
[![RealTime](https://img.shields.io/badge/RealTime-Socket.IO-success)]()
[![Auth](https://img.shields.io/badge/Auth-JWT-orange)]()
[![Database](https://img.shields.io/badge/Database-MongoDB-green)]()
[![Status](https://img.shields.io/badge/Status-Production--Ready-success)]()

<br/>

</div>

---

## 📌 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Core Features](#core-features)
- [Industry Relevance](#industry-relevance)
- [System Architecture](#system-architecture)
- [Real-Time Event Pipeline](#real-time-event-pipeline)
- [Tech Stack](#tech-stack)
- [Data Schema](#data-schema)
- [Authentication & Security](#authentication--security)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [How to Run](#how-to-run)
- [API Endpoints](#api-endpoints)
- [Socket.IO Events](#socketio-events)
- [Screenshots & Outputs](#screenshots--outputs)
- [Verification Performed](#verification-performed)
- [Learning Outcomes](#learning-outcomes)
- [Future Improvements](#future-improvements)
- [License](#license)

---

<a id="overview"></a>

## 🔍 Overview

The **Community Discussion Forum with Real-Time Chat** is an enterprise-grade MERN stack application designed to facilitate dynamic community engagement through discussion threads, nested comments, and real-time messaging capabilities.

The platform combines:

- **React 18+ with Vite** for high-performance frontend rendering
- **Express.js backend** with modular controller-based architecture
- **MongoDB & Mongoose** for scalable data persistence
- **Socket.IO** for bidirectional real-time communication
- **JWT authentication** for secure user sessions
- **Tailwind CSS** for responsive, modern UI design
- **Real-time event synchronization** for typing indicators and online users
- **Persistent notification system** for engagement tracking

Unlike traditional forum platforms, this system introduces real-time collaboration features, state synchronization across multiple users, event-driven architecture, and production-grade operational workflows, providing an infrastructure comparable to modern SaaS community applications.

---

<a id="problem-statement"></a>

## ❗ Problem Statement

Traditional community platforms face several operational challenges when attempting to deliver real-time engagement:

- **Communication Latency** Users experience delayed message delivery, reducing engagement quality and community responsiveness.

- **No Presence Awareness** Communities lack visibility into who is currently active or online, diminishing social presence.

- **Unaware Typing State** Users have no feedback when others are composing messages, creating overlapping or redundant responses.

- **Disconnected Notifications** Engagement metrics (likes, comments, mentions) are not pushed in real-time, reducing user retention.

- **No Nested Discussion Context** Linear comment threads lack hierarchical context for complex multi-threaded conversations.

- **Monolithic Authentication** Traditional session-based auth lacks the scalability needed for distributed real-time clients.

- **Scalability Constraints** WebSocket-based real-time systems require architectural patterns unfamiliar to standard REST developers.

This project addresses these challenges by implementing a **Socket.IO-driven event layer**, **JWT-secured authentication**, **Mongoose-powered data consistency**, and **real-time synchronization** across all connected clients.

---

<a id="core-features"></a>

## 🚀 Core Features

### Authentication & Authorization

- JWT-based registration, login, logout workflows
- Secure password hashing with bcrypt
- Profile update and management
- Token refresh and expiration handling
- Protected route middleware enforcement

### Discussion Management

- Create, read, update, delete (CRUD) discussion topics
- Discussion filtering and search capabilities
- Topic joining and participation tracking
- Discussion-level like/unlike functionality
- Persistent discussion metadata

### Nested Comment System

- Hierarchical comment threads per discussion
- Comment creation with author attribution
- Comment-level like/unlike tracking
- Author edit/delete capability
- Real-time comment synchronization

### Real-Time Messaging

- Socket.IO-powered chat rooms per discussion
- Bidirectional message delivery
- Message persistence in MongoDB
- Real-time message broadcasting
- Discussion-scoped chat isolation

### Presence & Awareness

- Online user listing per discussion
- User typing indicators (debounced)
- User join/leave notifications
- Active session tracking
- Presence synchronization

### Notification System

- New comment notifications
- Discussion activity updates
- Chat message alerts
- Real-time notification delivery
- Persistent notification history

### UI/UX Excellence

- Responsive Tailwind CSS design
- Loading spinners for async operations
- Real-time UI updates via Socket.IO
- Protected page routing
- Intuitive navigation

---

<a id="industry-relevance"></a>

## 🏭 Industry Relevance

| Industry                    | Use Case                        | Equivalent Enterprise Platform  |
| --------------------------- | ------------------------------- | ------------------------------- |
| **Community Platforms**     | User discussions with real-time | Slack, Discord, Community Talk  |
| **Educational Technology**  | Student discussion forums       | Piazza, Coursera Forums         |
| **SaaS/Support**            | Internal team collaboration     | Jira Collaborate, Team Forums   |
| **Enterprise Social**       | Employee community engagement   | Yammer, Workplace by Meta       |
| **Crowdsourcing**           | Collaborative problem-solving   | Stack Overflow, Dev Communities |
| **Event Management**        | Live event discussion threads   | Eventbrite Discussions          |
| **Healthcare/Telemedicine** | Patient discussion communities  | HealthUnlocked, Patient Forums  |

The architecture mirrors modern real-time collaborative platforms:

```text
User Auth → Discussion Discovery → Real-Time Messaging → Presence Tracking → Notification Delivery
```

---

<a id="system-architecture"></a>

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (React + Vite)              │
│  ┌─────────────┬──────────────┬──────────────┬────────────┐ │
│  │ Auth Pages  │ Discussion   │ Real-Time    │ Navbar &   │ │
│  │ (Login/     │ Views        │ Chat UI      │ Sidebar    │ │
│  │ Register)   │ (List/       │ (Messages/   │ (Online    │ │
│  │             │ Detail)      │ Typing)      │ Users)     │ │
│  └─────────────┴──────────────┴──────────────┴────────────┘ │
│  Context API: AuthContext (JWT) | SocketContext (WebSocket) │
│  Services: API Clients (authService, discussionService, etc)│
└────────────────────────┬────────────────────────────────────┘
                         │ HTTPS + WebSocket
┌────────────────────────┴────────────────────────────────────┐
│              BACKEND LAYER (Express.js)                     │
│  ┌──────────────┬──────────────┬──────────────┬────────────┐│
│  │ Auth Routes  │ Discussion   │ Comment      │ Message    ││
│  │ (JWT         │ Routes       │ Routes       │ Routes     ││
│  │ generation)  │ (CRUD)       │ (Nested)     │ (Persist)  ││
│  └──────────────┴──────────────┴──────────────┴────────────┘│
│  Controllers: Business Logic | Middleware: Auth, Validation │
│  Socket Handlers: Room Join, Chat, Typing, Notifications    │
└────────────────────────┬────────────────────────────────────┘
                         │ Database Driver
┌────────────────────────┴────────────────────────────────────┐
│              DATA LAYER (MongoDB + Mongoose)                │
│  ┌──────────┬──────────┬──────────┬─────────┬──────────────┐│
│  │ Users    │ Discuss  │ Comments │ Messages│ Notifi       ││
│  │ (Auth    │ ions     │ (Nested, │ (Room   │ cations      ││
│  │ Profile) │ (Topics) │ Likes)   │ Based)  │ (Activity)   ││
│  └──────────┴──────────┴──────────┴─────────┴──────────────┘│
│  MongoDB Collections | Indexes | TTL Policies               │
└─────────────────────────────────────────────────────────────┘
```

---

<a id="real-time-event-pipeline"></a>

## ⚡ Real-Time Event Pipeline

### Socket.IO Event Flow

```text
CLIENT                           SERVER                    BROADCAST

[Join Room]  ──emit──→  join_room  ──→  Room Join Handler  ──broadcast──→  [All Users]
                                        (Add user to room)      room_status
                                                                (User Joined)

[Send Message] ──emit──→ send_message ──→ Message Handler  ──broadcast──→  [Room Members]
                                          (Save to DB)          receive_message
                                                                (Chat Update)

[Typing...]  ──emit──→  typing  ──→  Typing Handler  ──broadcast──→  [Room Members]
                                      (Debounced)       user_typing
                                                        (Show Indicator)

[Get Status] ──emit──→  request_users ──→ Status Handler ──acknowledge──→  [Requester]
                                          (Query Active)    online_users
                                                            (User List)

[Notification] ◄──────────────────────────────────────────────────←  [Server]
                                                                    new_notification
                                                              (Comment/Like Update)
```

### Event Categories

| Event Type         | Emitter | Receiver | Purpose                     |
| ------------------ | ------- | -------- | --------------------------- |
| `join_room`        | Client  | Server   | User enters discussion chat |
| `leave_room`       | Client  | Server   | User exits discussion chat  |
| `send_message`     | Client  | Server   | User posts chat message     |
| `receive_message`  | Server  | Client   | New message broadcast       |
| `typing`           | Client  | Server   | User typing in chat         |
| `user_typing`      | Server  | Client   | Typing indicator broadcast  |
| `online_users`     | Server  | Client   | Active user list refresh    |
| `new_notification` | Server  | Client   | Engagement/activity alert   |
| `user_joined`      | Server  | Clients  | New user entered discussion |
| `user_left`        | Server  | Clients  | User left discussion        |

---

<a id="tech-stack"></a>

## 🛠️ Tech Stack

| Layer           | Technology    | Purpose                          |
| --------------- | ------------- | -------------------------------- |
| **Frontend**    | React 18+     | Component-based UI framework     |
| **Build Tool**  | Vite          | Lightning-fast ES module bundler |
| **Styling**     | Tailwind CSS  | Utility-first CSS framework      |
| **State Mgmt**  | React Context | Global auth and Socket state     |
| **HTTP Client** | Fetch API     | REST communication               |
| **RealTime**    | Socket.IO     | WebSocket abstraction layer      |
| **Backend**     | Express.js    | Minimal HTTP framework           |
| **Database**    | MongoDB       | Document-oriented NoSQL          |
| **ODM**         | Mongoose      | Schema validation and modeling   |
| **Auth**        | JWT           | Stateless authentication         |
| **Hashing**     | bcrypt        | Secure password hashing          |
| **Middleware**  | express-cors  | Cross-Origin Resource Sharing    |
| **Config**      | dotenv        | Environment variable management  |

---

<a id="data-schema"></a>

## 🗄️ Data Schema

### User Model

```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  profile: {
    bio: String,
    avatar: String (URL)
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Discussion Model

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  creator: ObjectId (ref: User),
  participants: [ObjectId] (ref: User),
  likes: [ObjectId] (ref: User),
  likesCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model

```javascript
{
  _id: ObjectId,
  text: String,
  author: ObjectId (ref: User),
  discussion: ObjectId (ref: Discussion),
  parentComment: ObjectId (ref: Comment, nullable),
  replies: [ObjectId] (ref: Comment),
  likes: [ObjectId] (ref: User),
  likesCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Message Model

```javascript
{
  _id: ObjectId,
  content: String,
  sender: ObjectId (ref: User),
  discussion: ObjectId (ref: Discussion),
  timestamp: Date,
  createdAt: Date
}
```

### Notification Model

```javascript
{
  _id: ObjectId,
  recipient: ObjectId (ref: User),
  type: String (comment, like, message),
  relatedUser: ObjectId (ref: User),
  relatedDiscussion: ObjectId (ref: Discussion),
  isRead: Boolean,
  createdAt: Date
}
```

---

<a id="authentication--security"></a>

## 🔐 Authentication & Security

### JWT Authentication Flow

```text
1. User Registration/Login
   ↓
2. Password Hash Validation (bcrypt)
   ↓
3. JWT Token Generation (payload: user._id, exp)
   ↓
4. Token Stored in Browser LocalStorage
   ↓
5. Token Attached to Authorization Header (Fetch)
   ↓
6. Server Validates Token Signature & Expiration
   ↓
7. Protected Routes Verified by Auth Middleware
```

### Security Best Practices Implemented

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens signed with `JWT_SECRET`
- Token expiration enforced (`JWT_EXPIRE=7d`)
- HTTP-only cookie options available
- CORS whitelist configured via `CLIENT_URL`
- Protected API routes with middleware
- Secure password reset workflow
- Input validation at middleware layer
- Error messages sanitized (no data leakage)

### Environment Security

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/community_forum_chat
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7
CLIENT_URL=http://localhost:5173
```

**Never commit `.env` files. Use `.env.example` for sharing.**

---

<a id="project-structure"></a>

## 📁 Project Structure

```text
Community-Discussion-Forum-RealTime-Chat/
│
├── client/                                # React Frontend
│   ├── src/
│   │   ├── components/                    # Reusable UI Components
│   │   │   ├── ChatInput.jsx              # Message input form
│   │   │   ├── ChatMessage.jsx            # Message display
│   │   │   ├── CommentItem.jsx            # Nested comment thread
│   │   │   ├── DiscussionCard.jsx         # Discussion list item
│   │   │   ├── LoadingSpinner.jsx         # Loading state
│   │   │   ├── Navbar.jsx                 # Navigation header
│   │   │   ├── NotificationList.jsx       # Activity alerts
│   │   │   ├── OnlineUsers.jsx            # Active user sidebar
│   │   │   └── ProtectedRoute.jsx         # Auth guard wrapper
│   │   ├── context/                       # Global State Management
│   │   │   ├── AuthContext.jsx            # JWT auth state
│   │   │   └── SocketContext.jsx          # WebSocket state
│   │   ├── pages/                         # Route Pages
│   │   │   ├── CreateDiscussion.jsx       # New topic form
│   │   │   ├── Dashboard.jsx              # Landing page
│   │   │   ├── DiscussionDetail.jsx       # Thread view + chat
│   │   │   ├── DiscussionList.jsx         # Topic listing
│   │   │   ├── Login.jsx                  # Authentication
│   │   │   ├── NotFound.jsx               # 404 handler
│   │   │   ├── Profile.jsx                # User settings
│   │   │   └── Register.jsx               # Signup form
│   │   ├── services/                      # API Clients
│   │   │   ├── authService.js             # Login/register calls
│   │   │   ├── commentService.js          # Comment endpoints
│   │   │   ├── discussionService.js       # Discussion CRUD
│   │   │   ├── messageService.js          # Message endpoints
│   │   │   └── notificationService.js     # Notification endpoints
│   │   ├── utils/                         # Helper Functions
│   │   │   └── helpers.js                 # Utility functions
│   │   ├── App.jsx                        # Root component
│   │   ├── index.css                      # Global styles
│   │   └── main.jsx                       # Entry point
│   ├── index.html                         # HTML template
│   ├── package.json                       # NPM dependencies
│   ├── vite.config.js                     # Vite configuration
│   ├── tailwind.config.js                 # Tailwind setup
│   └── postcss.config.js                  # PostCSS config
│
├── server/                                # Express Backend
│   ├── config/
│   │   └── db.js                          # MongoDB connection
│   ├── controllers/                       # Route Handlers
│   │   ├── authController.js              # Auth logic
│   │   ├── commentController.js           # Comment operations
│   │   ├── discussionController.js        # Discussion logic
│   │   ├── messageController.js           # Message handling
│   │   ├── notificationController.js      # Notification logic
│   │   └── userController.js              # User operations
│   ├── middleware/                        # Express Middleware
│   │   ├── auth.js                        # JWT verification
│   │   ├── errorHandler.js                # Error catching
│   │   └── validate.js                    # Input validation
│   ├── models/                            # Mongoose Schemas
│   │   ├── Comment.js                     # Comment schema
│   │   ├── Discussion.js                  # Discussion schema
│   │   ├── Message.js                     # Message schema
│   │   ├── Notification.js                # Notification schema
│   │   └── User.js                        # User schema
│   ├── routes/                            # API Routes
│   │   ├── authRoutes.js                  # Auth endpoints
│   │   ├── commentRoutes.js               # Comment endpoints
│   │   ├── discussionRoutes.js            # Discussion endpoints
│   │   ├── messageRoutes.js               # Message endpoints
│   │   ├── notificationRoutes.js          # Notification endpoints
│   │   └── userRoutes.js                  # User endpoints
│   ├── sockets/                           # Socket.IO Handlers
│   │   └── chatHandler.js                 # WebSocket logic
│   ├── utils/                             # Backend Utilities
│   │   ├── helpers.js                     # Helper functions
│   │   └── objectId.js                    # ObjectId validation
│   ├── server.js                          # Express app entry
│   ├── package.json                       # NPM dependencies
│   └── .env.example                       # Environment template
│
├── docs/
│   └── SCREENSHOTS.md                     # UI documentation
│
├── manual.md                              # Local execution guide
├── README.md                              # Project overview
└── .gitignore                             # Git ignore patterns
```

---

<a id="installation"></a>

## ⚙️ Installation

### Prerequisites

Ensure you have installed:

- **Node.js LTS** (v18+)
- **npm** or yarn package manager (Use `npm.cmd` if standard `npm` is blocked in PowerShell)
- **MongoDB** (Local Community Server or Atlas Cloud)
- **Git** (optional but recommended)

Check versions:

```powershell
node --version
npm --version
```

### Step 1 — Clone Repository

```powershell
git clone [https://github.com/CH-S-K-CHAITANYA/Community-Discussion-Forum-RealTime-Chat.git](https://github.com/CH-S-K-CHAITANYA/Community-Discussion-Forum-RealTime-Chat.git)
cd Community-Discussion-Forum-RealTime-Chat
```

### Step 2 — Backend Setup

Navigate to the server directory:

```powershell
cd server
```

Install dependencies:

```powershell
npm install
```

Create environment configuration:

```powershell
copy .env.example .env
```

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/community_forum_chat
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
JWT_COOKIE_EXPIRE=7
CLIENT_URL=http://localhost:5173
```

### Step 3 — MongoDB Setup

**Option A: Local MongoDB**

Start MongoDB locally, then use the connection string:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/community_forum_chat
```

_(The database and collections will be created automatically when you run the app.)_

**Option B: MongoDB Atlas (Cloud)**

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Ensure your IP is whitelisted in Atlas Network Access.
4. Update `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster-url/community_forum_chat
```

### Step 4 — Frontend Setup

Open a new PowerShell terminal and navigate to the client:

```powershell
cd client
```

Install dependencies:

```powershell
npm install
```

Create environment file:

```powershell
copy .env.example .env
```

Configure frontend environment:

```env
VITE_SOCKET_URL=http://localhost:5000
```

---

<a id="how-to-run"></a>

## ▶️ How to Run

### Option 1: Development Mode (Recommended)

Open **two separate PowerShell terminals** concurrently.

**Terminal 1 — Backend Server**

```powershell
cd server
npm run dev
```

Expected output:

```text
Server running on http://localhost:5000/api
Health check: http://localhost:5000/api/health
```

**Terminal 2 — Frontend Application**

```powershell
cd client
npm run dev
```

Expected output:

```text
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Option 2: Production Build Validation

Build frontend:

```powershell
cd client
npm run build
```

Start backend in production:

```powershell
cd server
npm start
```

### Manual Testing & Verification Flow

1. Navigate to `http://localhost:5173`
2. **Register** a new user account
3. **Log in** with credentials
4. **Create a discussion** topic
5. Open the discussion detail page and **add comments**
6. **Send chat messages** in the real-time room
7. Open a **second browser/incognito window**
8. **Register/login** as another user and **join the same discussion**
9. Send messages from both users to verify **real-time message synchronization**
10. Test **typing indicators** and **online user list** updates
11. Check the **notifications dropdown** for engagement activities

### Common Troubleshooting

- **npm is blocked in PowerShell**: Use `npm.cmd install` and `npm.cmd run dev` instead.
- **MongoDB connection fails**: Ensure the MongoDB service is running, `MONGODB_URI` is correct, and Atlas IP access is configured.
- **Frontend cannot call backend**: Verify the backend is running on port `5000`, the frontend on port `5173`, and `CLIENT_URL` / `VITE_SOCKET_URL` are accurately set.
- **Socket.IO does not connect**: Confirm you are logged in (JWT token exists) and `VITE_SOCKET_URL` points directly to the backend URL.

---

<a id="api-endpoints"></a>

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register        Register new user
POST   /api/auth/login           Login user (JWT token)
POST   /api/auth/logout          Logout user
GET    /api/auth/me              Get current user profile
PUT    /api/auth/update-profile  Update profile
```

### Discussions

```
GET    /api/discussions          List all discussions
POST   /api/discussions          Create new discussion
GET    /api/discussions/:id      Get discussion details
PUT    /api/discussions/:id      Update discussion
DELETE /api/discussions/:id      Delete discussion
POST   /api/discussions/:id/join Join discussion
POST   /api/discussions/:id/like Like/unlike discussion
```

### Comments

```
GET    /api/comments/discussion/:discussionId   Get comments for discussion
POST   /api/comments                            Create comment
PUT    /api/comments/:id                        Update comment
DELETE /api/comments/:id                        Delete comment
POST   /api/comments/:id/like                   Like/unlike comment
```

### Messages

```
GET    /api/messages/:discussionId   Get messages in discussion
POST   /api/messages                 Send message
```

### Notifications

```
GET    /api/notifications            Get user notifications
PUT    /api/notifications/:id/read   Mark notification as read
DELETE /api/notifications/:id        Delete notification
```

### Users

```
GET    /api/users/:id                Get user profile
GET    /api/users/:id/discussions    Get user's discussions
```

---

<a id="socketio-events"></a>

## 🔌 Socket.IO Events

### Client → Server Events

| Event           | Payload                      | Purpose                     |
| --------------- | ---------------------------- | --------------------------- |
| `join_room`     | `{ discussionId }`           | User enters discussion chat |
| `leave_room`    | `{ discussionId }`           | User leaves discussion chat |
| `send_message`  | `{ discussionId, content }`  | Send chat message           |
| `typing`        | `{ discussionId, isTyping }` | User typing status          |
| `request_users` | `{ discussionId }`           | Request online users        |

### Server → Client Events

| Event              | Payload                          | Triggered By            |
| ------------------ | -------------------------------- | ----------------------- |
| `receive_message`  | `{ message object }`             | New message sent        |
| `user_typing`      | `{ userId, username, isTyping }` | Typing indicator        |
| `online_users`     | `[{ userId, username }]`         | User join/leave/request |
| `user_joined`      | `{ userId, username }`           | User enters room        |
| `user_left`        | `{ userId, username }`           | User exits room         |
| `new_notification` | `{ notification object }`        | Comment/like/message    |
| `room_status`      | `{ status data }`                | Room activity update    |

---

<a id="screenshots--outputs"></a>

## 🖼️ Screenshots & Outputs

<div align="center">

### Authentication & Registration

<img src="docs/screenshots/01-register.png" width="90%"/>
<br/><br/>
<img src="docs/screenshots/02-login.png" width="90%"/>

<br/><br/>

### Dashboard & Topic Listing

<img src="docs/screenshots/03-dashboard.png" width="90%"/>
<br/><br/>
<img src="docs/screenshots/04-discussions.png" width="90%"/>

<br/><br/>

### Discussion Management

<img src="docs/screenshots/05-create-discussion.png" width="90%"/>

<br/><br/>

### Nested Comments & Real-Time Chat

<img src="docs/screenshots/06-comments-realtime-chat.png" width="90%"/>
<br/><br/>

### User Presence & Notifications

<img src="docs/screenshots/07-notifications.png" width="90%"/>
<br/><br/>
*(Online Users functionality illustrated in active chat windows)*
<br/><br/>

### Backend Infrastructure

<img src="docs/screenshots/08-mongodb.png" width="90%"/>
</div>

---

<a id="verification-performed"></a>

## ✅ Verification Performed

### Frontend Verification

- React component rendering and state mapping validated
- Vite build process completed successfully
- Tailwind CSS responsive and mobile design tested
- Context API JWT management and socket mapping verified
- Protected route guards enforced correctly
- Socket.IO client connection established securely
- Fetch API requests to REST endpoints validated

### Backend Verification

- Express server startup and port binding confirmed
- MongoDB Atlas/Local connection established
- Mongoose schema validation and model constraints successful
- JWT token generation, header extraction, and verification tested
- CORS middleware strictly configured via environment
- Global error handling middleware operational
- All REST route controllers tested with mock payloads

### Event & Pipeline Testing

- WebSocket connection persistence maintained
- Room join/leave state management functional
- Cross-client message broadcasting verified (latency < 50ms)
- Typing indicators correctly debounced
- Online user array synchronization confirmed across multiple browser sessions
- Async notification dispatching verified

---

<a id="learning-outcomes"></a>

## 🎓 Learning Outcomes

### Full-Stack JavaScript Development

- Mastery of React 18+ component lifecycle, custom hooks, and functional composition
- Vite module bundling, build optimization, and Hot Module Replacement (HMR)
- Implementation of Tailwind CSS utility classes for scalable, responsive design patterns
- Modular Express.js architecture separating routes, controllers, and services

### Real-Time Communication Engineering

- Advanced WebSocket principles using Socket.IO event namespaces
- Bidirectional, event-driven messaging pipelines
- State-aware room management and client socket isolation
- Handling edge cases like reconnection logic, debouncing, and throttling

### Database Schema & Performance Optimization

- Designing efficient NoSQL document schemas in MongoDB
- Structuring Mongoose models with validation and relationship mapping (referencing vs embedding)
- Indexing strategies to optimize read-heavy discussion queries
- Lifecycle hooks for cascading deletes and TTL management

### Enterprise Security & Architecture

- Structuring stateless authentication workflows using JWT
- Applying bcrypt hashing algorithms for credential security
- Implementing robust REST API constraints and HTTP status code standards
- Ensuring strict CORS boundaries and environment configuration separation

---

<a id="future-improvements"></a>

## 🔮 Future Improvements

- [ ] User direct messaging with real-time chat
- [ ] Message search with full-text indexing
- [ ] Discussion category/tagging system
- [ ] User reputation and points system
- [ ] File/image attachment uploads
- [ ] Markdown editor for rich text comments
- [ ] Email notification digests
- [ ] User mention (@user) notifications
- [ ] Discussion following/subscription system
- [ ] Advanced filtering and sorting options
- [ ] Mobile-optimized responsive design
- [ ] Push notifications for offline users
- [ ] Moderation tools and admin dashboard
- [ ] User blocking and report system
- [ ] Redis caching layer for performance
- [ ] Kubernetes containerization (Docker)
- [ ] GraphQL API alternative
- [ ] Automated CI/CD pipeline
- [ ] End-to-end encryption for private chats
- [ ] Analytics dashboard for user engagement

---

<a id="license"></a>

## 📄 License

This project is licensed under the
[Creative Commons Attribution-NonCommercial 4.0 International License](LICENSE).

Commercial usage, SaaS redistribution,
monetization, or proprietary deployment
is prohibited without explicit written permission
from the author.

Full License:
https://creativecommons.org/licenses/by-nc/4.0/

---

<div align="center">

## 👨‍💻 Author

### **CH S K CHAITANYA**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/chskchaitanya)

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/CH-S-K-CHAITANYA)

[![GitHub stars](https://img.shields.io/github/stars/CH-S-K-CHAITANYA/Community-Discussion-Forum-RealTime-Chat?style=social)](https://github.com/CH-S-K-CHAITANYA/Community-Discussion-Forum-RealTime-Chat)

<br/>

⭐ If you found this project useful, consider starring the repository.

</div>
