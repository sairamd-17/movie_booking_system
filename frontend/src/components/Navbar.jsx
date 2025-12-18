import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { Film, MapPin, User, LogOut, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { location } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-dark border-b border-gray-800 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Film className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-white">MovieBook</span>
          </Link>

          <div className="flex items-center space-x-6">
            {location.district && (
              <Link to="/location" className="flex items-center space-x-2 text-gray-300 hover:text-white">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location.district}</span>
              </Link>
            )}

            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <Link to="/admin" className="flex items-center space-x-2 text-gray-300 hover:text-white">
                    <LayoutDashboard className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                )}
                <Link to="/my-bookings" className="text-gray-300 hover:text-white">
                  My Bookings
                </Link>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-300" />
                    <span className="text-white">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-300 hover:text-primary"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-primary hover:bg-secondary px-6 py-2 rounded-lg text-white font-medium transition"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
