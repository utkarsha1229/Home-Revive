# HomeRevive - Home Service Providing Platform

![HomeRevive](https://img.shields.io/badge/Status-Active-brightgreen) ![Node.js](https://img.shields.io/badge/Node.js-v18+-green) ![React](https://img.shields.io/badge/React-v19+-blue) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

## 📋 Project Description

**HomeRevive** is a comprehensive full-stack web application that connects homeowners with professional home service providers. The platform enables users to browse services, book appointments, track service history, and leave reviews. It's built with a modern tech stack combining Node.js/Express backend with a React/Vite frontend.

### Key Use Cases
- 🏠 **Browse Services** - Explore various home services (cleaning, AC repair, plumbing, etc.)
- 📅 **Book Services** - Schedule appointments at convenient times
- 💳 **Track History** - View past and upcoming service bookings
- ⭐ **Leave Reviews** - Rate services and share feedback
- 🎁 **Earn Rewards** - Accumulate points through bookings and reviews

---

## 🏗️ Project Structure

```
home-revive/
├── backend/                    # Node.js/Express API Server
│   ├── config.env            # Environment configuration
│   ├── server.js             # Main server entry point
│   ├── package.json          # Backend dependencies
│   ├── README.md             # Backend documentation
│   ├── middleware/
│   │   ├── auth.js          # JWT authentication middleware
│   │   └── errorHandler.js  # Global error handler
│   ├── models/
│   │   ├── User.js          # User schema
│   │   ├── Order.js         # Service booking schema
│   │   └── Review.js        # Review schema
│   └── routes/
│       ├── auth.js          # Authentication endpoints
│       ├── orders.js        # Booking management endpoints
│       └── reviews.js       # Review endpoints
│
├── frontend/                   # React/Vite Application
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   ├── README.md             # Frontend documentation
│   ├── index.html            # HTML entry point
│   └── src/
│       ├── index.css         # Global styles
│       ├── main.jsx          # React entry point
│       ├── assets/           # Images and media
│       ├── components/       # Reusable React components
│       │   ├── NavigationBar.jsx
│       │   ├── ServiceCard.jsx
│       │   ├── ReviewDialogueBox.jsx
│       │   ├── GetRewardButton.jsx
│       │   └── ...
│       ├── Pages/            # Page components
│       │   ├── App.jsx
│       │   ├── Home.jsx
│       │   ├── Services.jsx
│       │   ├── BookSlot.jsx
│       │   ├── ServiceHistory.jsx
│       │   ├── Reviews.jsx
│       │   ├── Login.jsx
│       │   ├── Signup.jsx
│       │   └── About.jsx
│       ├── constants_and_dataset/
│       │   ├── services_data.jsx    # Service catalog
│       │   └── rewards_data.jsx     # Rewards information
│       └── utils/
│           └── api.js         # API client utilities
│
└── README.md                   # This file
```

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Other**: CORS, dotenv, Google Auth Library

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **Routing**: React Router DOM
- **UI Component**: Headless UI, Lucide React Icons
- **State Management**: React Hooks & Context API

---

## ✨ Features

### User Features
✅ User authentication (Sign up / Login / Logout)
✅ Browse and filter home services
✅ Book services with date and time selection
✅ View service history and booking details
✅ Leave and view reviews with star ratings
✅ Earn and track reward points
✅ Responsive design for mobile and desktop

### Backend Features
✅ Secure JWT-based authentication
✅ RESTful API endpoints
✅ MongoDB data persistence
✅ Error handling and validation
✅ CORS enabled for frontend communication
✅ Service booking management
✅ Review system with ratings

---

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (bundled with Node.js)
- **MongoDB Atlas Account** - [Create Free Account](https://www.mongodb.com/atlas)
- **Git** (optional, for cloning)

### MongoDB Atlas Setup
1. Create a MongoDB Atlas cluster
2. Create a database user
3. Whitelist your IP address
4. Get your connection string

---

## 🚀 Quick Start

### 1. Clone Repository (if applicable)
```bash
git clone <repository-url>
cd home-revive
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Environment variables are pre-configured in config.env
# Verify that MONGO_URI and JWT_SECRET are set correctly

# Start development server
npm run dev

# Or for production
npm start
```

The backend server will run on **http://localhost:5000**

### 3. Frontend Setup (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on **http://localhost:5173**

### 4. Access the Application

Open your browser and navigate to: **http://localhost:5173**

---

## 📊 Project Configuration

### Backend Configuration (backend/config.env)

```env
# MongoDB Connection
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/homerevive?retryWrites=true&w=majority&appName=homerevive

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Server Port
PORT=5000

# Google OAuth (if applicable)
GOOGLE_CLIENT_ID=your_google_client_id
```

### Frontend Configuration (frontend/vite.config.js)

The frontend is configured to:
- Use Vite for fast development
- Support React Fast Refresh
- Apply Tailwind CSS
- Auto-import React components

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile (requires authentication)

### Service Bookings (Orders)
- `POST /api/orders` - Create new service booking
- `GET /api/orders/:userId` - Get user's booking history
- `PUT /api/orders/:orderId` - Update booking status
- `DELETE /api/orders/:orderId` - Cancel booking

### Reviews
- `POST /api/reviews` - Add review for a service
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/:serviceId` - Get reviews for specific service
- `DELETE /api/reviews/:reviewId` - Delete review

### Health Check
- `GET /api/health` - Server health check

---

## 📁 Available Scripts

### Backend
```bash
npm run dev        # Start development server with auto-reload (nodemon)
npm start          # Start production server
npm install        # Install dependencies
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## 🔐 Authentication Flow

1. User signs up with email and password
2. Password is hashed using bcryptjs
3. User receives JWT token upon login
4. Token is stored in browser localStorage
5. All protected API calls include Authorization header with token
6. Token validates user identity for bookings and reviews

---

## 🗄️ Database Models

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Order Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  serviceName: String,
  bookingDate: Date,
  status: String,         // scheduled, in-progress, completed, cancelled
  price: Number,
  location: String,
  serviceType: String,
  createdAt: Date
}
```

### Review Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  serviceId: String,
  serviceName: String,
  rating: Number,         // 1-5
  comment: String,
  userName: String,
  createdAt: Date
}
```

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: MongoDB connection error
- **Solution**: Verify `MONGO_URI` in `config.env` and ensure your IP is whitelisted

**Problem**: Port 5000 already in use
- **Solution**: Change PORT in `.env` or kill existing process on port 5000

**Problem**: Module not found
- **Solution**: Run `npm install` in backend directory

### Frontend Issues

**Problem**: Cannot connect to backend API
- **Solution**: Ensure backend is running on port 5000 and check CORS configuration

**Problem**: Port 5173 already in use
- **Solution**: Vite will automatically use the next available port

**Problem**: Styling not working
- **Solution**: Ensure Tailwind CSS is properly installed and configured

---

## 📝 Development Guidelines

### Code Structure
- Frontend components are organized by responsibility (Pages, Components, Utils)
- Backend follows MVC pattern with routes, models, middleware
- API utilities handle all HTTP requests from frontend

### Adding New Features
1. Create API endpoint in backend routes
2. Add corresponding frontend component/page
3. Use API utilities in frontend components (`src/utils/api.js`)
4. Test with both development servers running

### Styling
- Frontend uses Tailwind CSS for utility-first styling
- Custom CSS in `src/index.css`
- Components use preprocessed classes for responsive design

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see individual README files in backend and frontend directories for details.

---

## 📞 Support

For issues, questions, or suggestions:
- Check existing documentation in `backend/README.md` and `frontend/FRONTEND_INTEGRATION_GUIDE.md`
- Review API endpoints and integration guide
- Check browser console and terminal for error messages

---

## 🎯 Future Enhancements

- Payment gateway integration
- Service provider dashboard
- Advanced analytics and reporting
- Real-time notifications
- Mobile app version
- Rating and recommendation system
- Service availability calendar

---

**Happy Coding! 🚀**
