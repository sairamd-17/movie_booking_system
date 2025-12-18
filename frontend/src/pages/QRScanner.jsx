import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scan, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';

const QRScanner = () => {
  const [qrInput, setQrInput] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const validateTicket = async () => {
    if (!qrInput.trim()) {
      setError('Please enter QR code data');
      return;
    }

    setScanning(true);
    setError('');
    setResult(null);

    try {
      const { data } = await axios.post('/api/bookings/validate-qr', {
        qrData: qrInput
      });

      setResult(data.booking);
    } catch (error) {
      setError(error.response?.data?.message || 'Validation failed');
    } finally {
      setScanning(false);
    }
  };

  const resetScanner = () => {
    setQrInput('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-dark py-12">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-light rounded-lg p-8"
        >
          <div className="text-center mb-8">
            <Scan className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">QR Ticket Scanner</h1>
            <p className="text-gray-400">Scan or paste QR code data to validate tickets</p>
          </div>

          {!result && (
            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">
                  QR Code Data
                </label>
                <textarea
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  placeholder="Paste QR code data here..."
                  className="w-full h-32 bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:outline-none"
                />
              </div>

              <button
                onClick={validateTicket}
                disabled={scanning}
                className="w-full bg-primary hover:bg-secondary py-4 rounded-lg text-white font-semibold text-lg transition disabled:opacity-50"
              >
                {scanning ? 'Validating...' : 'Validate Ticket'}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-red-500/20 border border-red-500 rounded-lg p-4 flex items-center space-x-3"
                >
                  <XCircle className="w-6 h-6 text-red-500" />
                  <span className="text-red-400">{error}</span>
                </motion.div>
              )}
            </div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-6">Ticket Valid!</h2>

              <div className="bg-dark rounded-lg p-6 mb-6 text-left">
                <div className="grid grid-cols-2 gap-4 text-gray-300">
                  <div>
                    <p className="text-sm text-gray-500">Booking ID</p>
                    <p className="font-semibold text-white">{result.bookingId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Movie</p>
                    <p className="font-semibold text-white">{result.movie}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Theatre</p>
                    <p className="font-semibold text-white">{result.theatre}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Screen</p>
                    <p className="font-semibold text-white">{result.screen}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Show Time</p>
                    <p className="font-semibold text-white">{result.showTime}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Seats</p>
                    <p className="font-semibold text-white">{result.seats.join(', ')}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-500">Scanned At</p>
                    <p className="font-semibold text-green-400">
                      {new Date(result.scannedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={resetScanner}
                className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-lg text-white font-semibold transition"
              >
                Scan Another Ticket
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default QRScanner;