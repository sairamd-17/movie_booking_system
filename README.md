# 🎬 MovieBook - Online Movie Ticket Booking System

A production-ready, full-stack movie ticket booking platform built with the MERN stack. Features include location-based movie filtering, real-time seat selection, payment integration, QR code ticketing, and comprehensive admin dashboard.

## 🚀 Features

### User Features
- **Authentication & Authorization**
  - JWT-based secure authentication
  - Role-based access control (USER/ADMIN)
  - Age verification for A-rated movies
  
- **Location-Based Filtering**
  - Select state, district, and preferred language
  - View movies available only in selected location
  - Theatre-first or movie-first browsing

- **Movie Browsing**
  - Now Showing & Upcoming movies
  - Advanced filters (genre, language, location)
  - Search functionality
  - Detailed movie pages with cast, crew, trailer

- **Smart Booking System**
  - Visual seat selection interface
  - Real-time seat availability
  - Race-condition safe booking logic
  - Time-based show filtering (expired shows auto-hide)
  - Age restriction enforcement

- **Payment & Ticketing**
  - Stripe/Razorpay integration ready
  - QR code generation for tickets
  - Booking history with cancellation
  - QR code validation at theatre entry

### Admin Features
- **Content Management**
  - Add/Update/Delete movies, theatres, screens, shows
  - Seat layout configuration
  - Show scheduling

- **Analytics Dashboard**
  - Revenue analytics (daily, monthly, movie-wise)
  - User statistics
  - Booking reports
  - Interactive charts with Recharts

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT + bcrypt
- **Payment:** Stripe
- **QR Codes:** qrcode library

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **State Management:** Context API
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React

## 📁 Project Structure

```
movie_booking_system/
├── backend/
│   ├── api-function/          # Controllers
│   │   ├── auth.controller.js
│   │   ├── movie.controller.js
│   │   ├── booking.controller.js
│   │   ├── payment.controller.js
│   │   └── admin.controller.js
│   ├── db-connect/            # Database connection
│   │   └── mongo.js
│   ├── middleware/            # Auth & error handling
│   │   ├── auth.middleware.js
│   │   ├── admin.middleware.js
│   │   └── error.middleware.js
│   ├── models/                # MongoDB schemas
│   │   ├── User.js
│   │   ├── Movie.js
│   │   ├── Theatre.js
│   │   ├── Screen.js
│   │   ├── Show.js
│   │   ├── Booking.js
│   │   └── Payment.js
│   ├── routes/                # API routes
│   │   ├── basic-routes.js
│   │   └── admin-routes.js
│   ├── index.js               # Server entry point
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/        # Reusable components
    │   │   ├── Navbar.jsx
    │   │   ├── MovieCard.jsx
    │   │   ├── SeatLayout.jsx
    │   │   └── LoadingSkeleton.jsx
    │   ├── pages/             # Page components
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── LocationSelector.jsx
    │   │   ├── MovieDetails.jsx
    │   │   ├── Booking.jsx
    │   │   ├── Payment.jsx
    │   │   ├── BookingSuccess.jsx
    │   │   ├── MyBookings.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── context/           # Global state
    │   │   ├── AuthContext.jsx
    │   │   └── LocationContext.jsx
    │   ├── services/          # API calls
    │   │   └── api.js
    │   ├── routes/            # Route protection
    │   │   └── ProtectedRoute.jsx
    │   ├── utils/             # Constants & helpers
    │   │   └── constants.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── index.html
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- Stripe account (for payment integration)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/movieBooking?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   JWT_EXPIRE=7d
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   NODE_ENV=development
   ```

4. **Start the server:**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🗄️ Database Schema

### User
- name, email, password (hashed), phone, age
- role (USER/ADMIN)
- location (state, district)

### Movie
- title, description, duration, genre[], language[]
- rating (U/UA/A/S), cast[], crew[]
- poster, banner, trailer
- releaseDate, status (NOW_SHOWING/UPCOMING/ENDED)

### Theatre
- name, location (state, district, address, pincode)
- facilities[], contactNumber, isActive

### Screen
- name, theatre (ref), seatLayout, totalSeats
- screenType (2D/3D/IMAX/4DX)

### Show
- movie (ref), theatre (ref), screen (ref)
- date, startTime, endTime, language
- availableSeats, bookedSeats[]

### Booking
- user (ref), show (ref), seats[]
- totalAmount, bookingStatus, paymentStatus
- bookingId, qrCode, isScanned

### Payment
- booking (ref), user (ref), amount
- paymentMethod, transactionId, status

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Movies
- `GET /api/movies` - Get all movies (with filters)
- `GET /api/movies/:id` - Get movie details
- `GET /api/movies/:movieId/shows` - Get movie shows

### Bookings
- `POST /api/bookings` - Create booking (protected)
- `POST /api/bookings/:bookingId/confirm` - Confirm booking (protected)
- `GET /api/bookings` - Get user bookings (protected)
- `DELETE /api/bookings/:id` - Cancel booking (protected)
- `POST /api/bookings/validate-qr` - Validate QR code

### Payments
- `POST /api/payments/create-intent` - Create payment intent (protected)
- `POST /api/payments/confirm` - Confirm payment (protected)
- `GET /api/payments` - Get payment history (protected)

### Admin (All require admin role)
- `POST /api/admin/movies` - Create movie
- `PUT /api/admin/movies/:id` - Update movie
- `DELETE /api/admin/movies/:id` - Delete movie
- `POST /api/admin/theatres` - Create theatre
- `POST /api/admin/screens` - Create screen
- `POST /api/admin/shows` - Create show
- `GET /api/admin/analytics` - Get analytics
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/users` - Get all users

## 🎨 UI Features

- **Dark Mode:** Premium dark theme throughout
- **Responsive Design:** Works on all devices
- **Smooth Animations:** Framer Motion powered transitions
- **Loading States:** Skeleton loaders for better UX
- **Interactive Elements:** Hover effects, smooth transitions
- **Clean Typography:** Inter font family
- **Custom Scrollbar:** Themed scrollbar design

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes (frontend & backend)
- Role-based access control
- Input validation
- MongoDB injection prevention
- CORS enabled
- Environment variable protection

## 🎯 Key Highlights

1. **Race-Condition Safe Booking:** Uses MongoDB transactions to prevent double booking
2. **Age Restriction:** Backend validation prevents underage users from booking A-rated movies
3. **Time-Based Filtering:** Automatically hides expired shows
4. **Location-Based:** Shows only movies available in user's selected location
5. **QR Code Ticketing:** Generates unique QR codes for theatre entry validation
6. **Real-Time Seat Selection:** Visual seat layout with live availability
7. **Admin Analytics:** Comprehensive revenue and booking analytics with charts

## 📱 User Flow

1. User signs up with age verification
2. Selects location (state, district, language)
3. Browses movies filtered by location
4. Views movie details, cast, trailer
5. Selects show date and time
6. Chooses seats from visual layout
7. Proceeds to payment
8. Receives booking confirmation with QR code
9. Shows QR code at theatre for entry

## 🛡️ Production Considerations

- Use strong JWT secrets in production
- Enable HTTPS
- Set up proper MongoDB indexes
- Implement rate limiting
- Add request validation
- Set up logging (Winston/Morgan)
- Configure CORS properly
- Use environment-specific configs
- Implement proper error tracking (Sentry)
- Set up CI/CD pipeline

## 📝 Future Enhancements

- Email notifications
- SMS alerts
- Movie recommendations
- User reviews & ratings
- Loyalty points system
- Multiple payment gateways
- Social media integration
- Push notifications
- Advanced seat selection (couple seats, wheelchair)
- Food & beverage ordering

## 👨‍💻 Development

```bash
# Install dependencies for both frontend and backend
cd backend && npm install
cd ../frontend && npm install

# Run both servers concurrently (from root)
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```

## 📄 License

This project is created for educational and portfolio purposes.

## 🤝 Contributing

This is a portfolio project. Feel free to fork and customize for your needs.

---

**Built with ❤️ using MERN Stack**

For any queries or issues, please create an issue in the repository.
