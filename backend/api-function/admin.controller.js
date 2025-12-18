const Movie = require('../models/Movie');
const Theatre = require('../models/Theatre');
const Screen = require('../models/Screen');
const Show = require('../models/Show');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Payment = require('../models/Payment');

// Movie Management
exports.createMovie = async (req, res) => {
  try {
    const {
      title, director, genre, language, duration, rating, price,
      releaseDate, posterUrl, trailerUrl, cast, description, status
    } = req.body;

    // Validation
    if (!title || !director || !genre || !language || !duration || 
        rating === undefined || !price || !releaseDate || !posterUrl || 
        !trailerUrl || !description || !status) {
      return res.status(400).json({ 
        success: false, 
        message: 'All required fields must be provided' 
      });
    }

    // Convert genre and cast from comma-separated strings to arrays
    const genreArray = typeof genre === 'string' ? genre.split(',').map(g => g.trim()) : genre;
    const castArray = typeof cast === 'string' ? cast.split(',').map(c => c.trim()) : cast;

    const movie = await Movie.create({
      title,
      director,
      genre: genreArray,
      language,
      duration: Number(duration),
      rating: Number(rating),
      price: Number(price),
      releaseDate: new Date(releaseDate),
      posterUrl,
      trailerUrl,
      cast: castArray,
      description,
      status
    });

    res.status(201).json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    const {
      title, director, genre, language, duration, rating, price,
      releaseDate, posterUrl, trailerUrl, cast, description, status
    } = req.body;

    // Convert genre and cast from comma-separated strings to arrays if needed
    const updateData = {
      title,
      director,
      genre: typeof genre === 'string' ? genre.split(',').map(g => g.trim()) : genre,
      language,
      duration: duration ? Number(duration) : undefined,
      rating: rating !== undefined ? Number(rating) : undefined,
      price: price ? Number(price) : undefined,
      releaseDate: releaseDate ? new Date(releaseDate) : undefined,
      posterUrl,
      trailerUrl,
      cast: typeof cast === 'string' ? cast.split(',').map(c => c.trim()) : cast,
      description,
      status
    };

    // Remove undefined values
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    });

    const movie = await Movie.findByIdAndUpdate(req.params.id, updateData, { 
      new: true, 
      runValidators: true 
    });
    
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }
    
    res.status(200).json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }
    res.status(200).json({ success: true, message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Theatre Management
exports.createTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.create(req.body);
    res.status(201).json({ success: true, theatre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!theatre) {
      return res.status(404).json({ success: false, message: 'Theatre not found' });
    }
    res.status(200).json({ success: true, theatre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (!theatre) {
      return res.status(404).json({ success: false, message: 'Theatre not found' });
    }
    res.status(200).json({ success: true, message: 'Theatre deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find();
    res.status(200).json({ success: true, count: theatres.length, theatres });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Screen Management
exports.createScreen = async (req, res) => {
  try {
    const screen = await Screen.create(req.body);
    res.status(201).json({ success: true, screen });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateScreen = async (req, res) => {
  try {
    const screen = await Screen.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!screen) {
      return res.status(404).json({ success: false, message: 'Screen not found' });
    }
    res.status(200).json({ success: true, screen });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteScreen = async (req, res) => {
  try {
    const screen = await Screen.findByIdAndDelete(req.params.id);
    if (!screen) {
      return res.status(404).json({ success: false, message: 'Screen not found' });
    }
    res.status(200).json({ success: true, message: 'Screen deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Show Management
exports.createShow = async (req, res) => {
  try {
    const screen = await Screen.findById(req.body.screen);
    const show = await Show.create({
      ...req.body,
      availableSeats: screen.totalSeats,
      bookedSeats: []
    });
    res.status(201).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!show) {
      return res.status(404).json({ success: false, message: 'Show not found' });
    }
    res.status(200).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (!show) {
      return res.status(404).json({ success: false, message: 'Show not found' });
    }
    res.status(200).json({ success: true, message: 'Show deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all shows
exports.getAllShows = async (req, res) => {
  try {
    const shows = await Show.find()
      .populate('movie', 'title')
      .populate('theatre', 'name')
      .populate('screen', 'name')
      .sort({ date: -1, startTime: -1 });
    res.status(200).json({ success: true, count: shows.length, shows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all screens
exports.getAllScreens = async (req, res) => {
  try {
    const screens = await Screen.find().populate('theatre', 'name');
    res.status(200).json({ success: true, count: screens.length, screens });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Analytics
exports.getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'USER' });
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = await Payment.aggregate([
      { $match: { status: 'success' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const dailyRevenue = await Payment.aggregate([
      { $match: { status: 'success' } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$amount' },
          bookings: { $sum: 1 }
        }
      },
      { $sort: { _id: -1 } },
      { $limit: 30 }
    ]);

    const movieWiseRevenue = await Booking.aggregate([
      { $match: { status: 'confirmed' } },
      {
        $lookup: {
          from: 'shows',
          localField: 'show',
          foreignField: '_id',
          as: 'showData'
        }
      },
      { $unwind: '$showData' },
      {
        $lookup: {
          from: 'movies',
          localField: 'showData.movie',
          foreignField: '_id',
          as: 'movieData'
        }
      },
      { $unwind: '$movieData' },
      {
        $group: {
          _id: '$movieData.title',
          revenue: { $sum: '$amount' },
          bookings: { $sum: 1 }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 10 }
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalUsers,
        totalBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        dailyRevenue,
        movieWiseRevenue
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate({
        path: 'show',
        populate: ['movie', 'theatre', 'screen']
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: bookings.length, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'USER' }).select('-password');
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
