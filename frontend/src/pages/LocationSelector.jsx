import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from '../context/LocationContext';
import { motion } from 'framer-motion';
import { MapPin, Globe } from 'lucide-react';
import { STATES, DISTRICTS, LANGUAGES } from '../utils/constants';

const LocationSelector = () => {
  const { location, updateLocation } = useLocation();
  const [formData, setFormData] = useState(location);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateLocation(formData);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white">Select Your Location</h2>
          <p className="text-gray-400 mt-2">We'll show movies available in your area</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-light p-8 rounded-lg shadow-xl space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">State</label>
            <select
              required
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value, district: '' })}
              className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
            >
              <option value="">Select State</option>
              {STATES.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          {formData.state && (
            <div>
              <label className="block text-gray-300 mb-2">District</label>
              <select
                required
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
              >
                <option value="">Select District</option>
                {DISTRICTS[formData.state]?.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-gray-300 mb-2">Preferred Language</label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <select
                required
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                className="w-full bg-dark border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary"
              >
                <option value="">Select Language</option>
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary hover:bg-secondary py-3 rounded-lg text-white font-semibold transition"
          >
            Continue
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default LocationSelector;
