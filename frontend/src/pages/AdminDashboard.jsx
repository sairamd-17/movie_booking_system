import { useState, useEffect } from 'react';
import { getAnalytics, getAllBookings, getAllUsers, getMovies } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { Users, Ticket, DollarSign, Film, Bell } from 'lucide-react';
import AdminMovies from './AdminMovies';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [analytics, setAnalytics] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new booking notification
      if (Math.random() > 0.8) {
        const newNotification = {
          id: Date.now(),
          message: `New booking for ${movies[Math.floor(Math.random() * movies.length)]?.title || 'Movie'} - Seats A${Math.floor(Math.random() * 10) + 1}, A${Math.floor(Math.random() * 10) + 1}`,
          time: new Date().toLocaleTimeString()
        };
        setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [movies]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, bookingsRes, usersRes, moviesRes] = await Promise.all([
        getAnalytics(),
        getAllBookings(),
        getAllUsers(),
        getMovies()
      ]);
      setAnalytics(analyticsRes.data.analytics);
      setBookings(bookingsRes.data.bookings);
      setUsers(usersRes.data.users);
      setMovies(moviesRes.data.movies);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-white text-center py-20">Loading...</div>;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart },
    { id: 'movies', label: 'Movies', icon: Film },
    { id: 'bookings', label: 'Bookings', icon: Ticket },
    { id: 'users', label: 'Users', icon: Users }
  ];

  const renderDashboard = () => {
    const stats = [
      { label: 'Total Users', value: analytics?.totalUsers || 0, icon: Users, color: 'bg-blue-500' },
      { label: 'Total Bookings', value: analytics?.totalBookings || 0, icon: Ticket, color: 'bg-green-500' },
      { label: 'Total Revenue', value: `₹${analytics?.totalRevenue || 0}`, icon: DollarSign, color: 'bg-yellow-500' },
      { label: 'Total Movies', value: movies.length, icon: Film, color: 'bg-purple-500' }
    ];

    return (
      <div className="space-y-6">
        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="bg-dark-light rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-white">Recent Notifications</h3>
            </div>
            <div className="space-y-2">
              {notifications.map(notification => (
                <div key={notification.id} className="bg-dark p-3 rounded flex justify-between items-center">
                  <span className="text-white text-sm">{notification.message}</span>
                  <span className="text-gray-400 text-xs">{notification.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="bg-dark-light rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-lg`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-dark-light rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Daily Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics?.dailyRevenue || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="_id" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ backgroundColor: '#1f1f1f', border: 'none', borderRadius: '8px' }} labelStyle={{ color: '#fff' }} />
                <Bar dataKey="revenue" fill="#e50914" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-dark-light rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Top Movies</h3>
            <div className="space-y-3">
              {(analytics?.movieWiseRevenue || []).slice(0, 5).map((movie, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-dark rounded">
                  <span className="text-white font-medium">{movie._id}</span>
                  <span className="text-primary font-bold">₹{movie.revenue}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBookings = () => (
    <div className="bg-dark-light rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Recent Bookings</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left text-gray-400 py-3">Booking ID</th>
              <th className="text-left text-gray-400 py-3">User</th>
              <th className="text-left text-gray-400 py-3">Movie</th>
              <th className="text-left text-gray-400 py-3">Seats</th>
              <th className="text-left text-gray-400 py-3">Amount</th>
              <th className="text-left text-gray-400 py-3">UPI ID</th>
              <th className="text-left text-gray-400 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.slice(0, 10).map((booking, idx) => (
              <tr key={idx} className="border-b border-gray-800">
                <td className="py-3 text-white">{booking.bookingId}</td>
                <td className="py-3 text-white">{booking.user?.name || 'N/A'}</td>
                <td className="py-3 text-white">{booking.show?.movie?.title || 'N/A'}</td>
                <td className="py-3 text-white">{booking.seats?.map(s => s.seatNumber).join(', ') || 'N/A'}</td>
                <td className="py-3 text-white">₹{booking.amount}</td>
                <td className="py-3 text-white">{booking.upiId || 'N/A'}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    booking.paymentStatus === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {booking.paymentStatus || booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="bg-dark-light rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Users</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="text-left text-gray-400 py-3">Name</th>
              <th className="text-left text-gray-400 py-3">Email</th>
              <th className="text-left text-gray-400 py-3">Age</th>
              <th className="text-left text-gray-400 py-3">Phone</th>
              <th className="text-left text-gray-400 py-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.slice(0, 10).map((user, idx) => (
              <tr key={idx} className="border-b border-gray-800">
                <td className="py-3 text-white">{user.name}</td>
                <td className="py-3 text-white">{user.email}</td>
                <td className="py-3 text-white">{user.age}</td>
                <td className="py-3 text-white">{user.phone}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded text-xs ${
                    user.role === 'ADMIN' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );



  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'movies': return <AdminMovies />;
      case 'bookings': return renderBookings();
      case 'users': return renderUsers();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-dark py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>
        
        <div className="flex space-x-1 mb-8 bg-dark-light rounded-lg p-1">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition ${activeTab === tab.id ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'}`}>
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;
