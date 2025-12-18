import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { ProtectedRoute, AdminRoute } from './routes/ProtectedRoute';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import LocationSelector from './pages/LocationSelector';
import MovieDetails from './pages/MovieDetails';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import BookingSuccess from './pages/BookingSuccess';
import SeatSelection from './pages/SeatSelection';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import AdminMovies from './pages/AdminMovies';
import QRScanner from './pages/QRScanner';

function App() {
  return (
    <Router>
      <AuthProvider>
        <LocationProvider>
          <div className="min-h-screen bg-dark">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/location" element={<LocationSelector />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              
              <Route path="/booking/:showId" element={
                <ProtectedRoute><SeatSelection /></ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute><Payment /></ProtectedRoute>
              } />
              <Route path="/booking-success" element={
                <ProtectedRoute><BookingSuccess /></ProtectedRoute>
              } />
              <Route path="/payment/:bookingId" element={
                <ProtectedRoute><Payment /></ProtectedRoute>
              } />
              <Route path="/booking-success/:bookingId" element={
                <ProtectedRoute><BookingSuccess /></ProtectedRoute>
              } />
              <Route path="/my-bookings" element={
                <ProtectedRoute><MyBookings /></ProtectedRoute>
              } />
              <Route path="/qr-scanner" element={<QRScanner />} />
              
              <Route path="/admin" element={
                <AdminRoute><AdminDashboard /></AdminRoute>
              } />
              <Route path="/admin/dashboard" element={
                <AdminRoute><AdminDashboard /></AdminRoute>
              } />
              <Route path="/admin/movies" element={
                <AdminRoute><AdminMovies /></AdminRoute>
              } />
            </Routes>
          </div>
        </LocationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
