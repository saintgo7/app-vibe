# App Vibe - Social Media Application

A modern social media platform built with React and Node.js.

## Features

- 🔐 User Authentication (JWT)
- 📝 Create, Edit, Delete Posts
- ❤️ Like & Comment on Posts
- 👥 Follow/Unfollow Users
- 👤 User Profiles
- 📱 Responsive Design
- ⚡ Real-time Notifications

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router
- Axios
- Zustand (State Management)

### Backend
- Node.js
- Express
- MongoDB
- JWT Authentication
- Socket.io (Real-time features)
- Multer (File uploads)

## Project Structure

```
app-vibe/
├── client/          # Frontend React application
│   ├── src/
│   ├── public/
│   └── package.json
├── server/          # Backend API
│   ├── src/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd app-vibe
```

2. Install dependencies

**Frontend:**
```bash
cd client
npm install
```

**Backend:**
```bash
cd server
npm install
```

3. Set up environment variables

Create `.env` files in both client and server directories (see `.env.example` files)

4. Run the application

**Backend (Terminal 1):**
```bash
cd server
npm run dev
```

**Frontend (Terminal 2):**
```bash
cd client
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/Unlike post
- `POST /api/posts/:id/comment` - Comment on post

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `POST /api/users/:id/follow` - Follow/Unfollow user
- `GET /api/users/:id/followers` - Get followers
- `GET /api/users/:id/following` - Get following

## License

MIT
