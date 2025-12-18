const Movie = require('../models/Movie');
const Show = require('../models/Show');

exports.getAllMovies = async (req, res) => {
  try {
    const { status, language, genre, search } = req.query;
    let query = {};

    if (status) query.status = status;
    if (language) query.language = language;
    if (genre) query.genre = { $in: [genre] };
    if (search) query.title = { $regex: search, $options: 'i' };

    const movies = await Movie.find(query).sort({ releaseDate: -1 });

    res.status(200).json({ success: true, count: movies.length, movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ success: false, message: 'Movie not found' });
    }
    res.status(200).json({ success: true, movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMovieShows = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { date } = req.query;

    let query = { movie: movieId };
    if (date) {
      const searchDate = new Date(date);
      query.date = {
        $gte: new Date(searchDate.setHours(0, 0, 0, 0)),
        $lt: new Date(searchDate.setHours(23, 59, 59, 999))
      };
    }

    const shows = await Show.find(query)
      .populate('theatre')
      .populate('screen')
      .populate('movie')
      .sort({ date: 1, startTime: 1 });

    res.status(200).json({ success: true, count: shows.length, shows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.showId)
      .populate('movie')
      .populate('theatre')
      .populate('screen');

    if (!show) {
      return res.status(404).json({ success: false, message: 'Show not found' });
    }

    res.status(200).json({ success: true, show });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
