const express = require('express');
const axios = require('axios');
const { requireAuth } = require('../middleware/auth');
const { pool } = require('../config/database');
const router = express.Router();

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_KEY = process.env.TMDB_KEY;

// TMDB proxy routes (protected)
router.get('/trending', requireAuth, async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_KEY}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch trending movies' });
  }
});

router.get('/popular', requireAuth, async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_KEY}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch popular movies' });
  }
});

router.get('/top-rated', requireAuth, async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_KEY}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch top rated movies' });
  }
});

router.get('/upcoming', requireAuth, async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_KEY}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch upcoming movies' });
  }
});

router.get('/genre/:genreId', requireAuth, async (req, res) => {
  try {
    const { genreId } = req.params;
    console.log('Fetching genre:', genreId, 'with API key:', TMDB_KEY ? 'Present' : 'Missing');
    const response = await axios.get(
      `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_KEY}&with_genres=${genreId}&sort_by=popularity.desc`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    console.error('Full error:', error.response?.data || error);
    res.status(500).json({ message: 'Failed to fetch movies by genre' });
  }
});

router.get('/tv-trending', requireAuth, async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/trending/tv/week?api_key=${TMDB_KEY}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch TV shows' });
  }
});

router.get('/search', requireAuth, async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: 'Query parameter required' });
    }
    const response = await axios.get(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(query)}`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to search movies' });
  }
});

router.get('/details/:movieId', requireAuth, async (req, res) => {
  try {
    const { movieId } = req.params;
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_KEY}&append_to_response=videos`
    );
    res.json(response.data);
  } catch (error) {
    console.error('TMDB Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch movie details' });
  }
});

// My List routes
router.get('/my-list', requireAuth, async (req, res) => {
  try {
    const [list] = await pool.execute(
      'SELECT * FROM my_list WHERE user_id = ? ORDER BY added_at DESC',
      [req.user.userId]
    );
    res.json(list);
  } catch (error) {
    console.error('My List Error:', error.message);
    res.status(500).json({ message: 'Failed to fetch my list' });
  }
});

router.post('/my-list', requireAuth, async (req, res) => {
  try {
    const { movie_id, movie_type = 'movie' } = req.body;
    await pool.execute(
      'INSERT INTO my_list (user_id, movie_id, movie_type) VALUES (?, ?, ?)',
      [req.user.userId, movie_id, movie_type]
    );
    res.status(201).json({ message: 'Added to my list' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Movie already in list' });
    }
    console.error('My List Error:', error.message);
    res.status(500).json({ message: 'Failed to add to my list' });
  }
});

router.delete('/my-list/:movieId', requireAuth, async (req, res) => {
  try {
    const { movieId } = req.params;
    await pool.execute(
      'DELETE FROM my_list WHERE user_id = ? AND movie_id = ?',
      [req.user.userId, movieId]
    );
    res.json({ message: 'Removed from my list' });
  } catch (error) {
    console.error('My List Error:', error.message);
    res.status(500).json({ message: 'Failed to remove from my list' });
  }
});

module.exports = router;
