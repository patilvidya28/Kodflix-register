import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { moviesAPI, getBackdropUrl, getImageUrl } from '../api/api';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [heroMovie, setHeroMovie] = useState(null);
  const [movies, setMovies] = useState({
    trending: [],
    popular: [],
    topRated: [],
    upcoming: [],
    action: [],
    comedy: [],
    tvShows: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllMovies();
  }, []);

  const fetchAllMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all movie data with individual error handling
      const fetchWithFallback = async (fetchFn, fallback = { results: [] }) => {
        try {
          return await fetchFn();
        } catch (err) {
          console.error('Fetch error:', err.message);
          return fallback;
        }
      };

      const [
        trendingRes,
        popularRes,
        topRatedRes,
        upcomingRes,
        actionRes,
        comedyRes,
        tvRes,
      ] = await Promise.all([
        fetchWithFallback(moviesAPI.getTrending),
        fetchWithFallback(moviesAPI.getPopular),
        fetchWithFallback(moviesAPI.getTopRated),
        fetchWithFallback(moviesAPI.getUpcoming),
        fetchWithFallback(() => moviesAPI.getByGenre(28)), // Action
        fetchWithFallback(() => moviesAPI.getByGenre(35)), // Comedy
        fetchWithFallback(moviesAPI.getTVShows),
      ]);

      setMovies({
        trending: trendingRes.results || [],
        popular: popularRes.results || [],
        topRated: topRatedRes.results || [],
        upcoming: upcomingRes.results || [],
        action: actionRes.results || [],
        comedy: comedyRes.results || [],
        tvShows: tvRes.results || [],
      });

      // Set hero movie from trending
      if (trendingRes.results?.length > 0) {
        const withBackdrop = trendingRes.results.filter((m) => m.backdrop_path);
        setHeroMovie(
          withBackdrop[Math.floor(Math.random() * withBackdrop.length)]
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const truncateOverview = (text, maxLength = 150) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading KODFLIX...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>Error loading content: {error}</p>
        <button onClick={fetchAllMovies}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />

      {/* Hero Section */}
      {heroMovie && (
        <div
          className="hero-banner"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(20, 20, 20, 0) 0%, rgba(20, 20, 20, 0.8) 60%, #141414 100%), url(${getBackdropUrl(
              heroMovie.backdrop_path
            )})`,
          }}
        >
          <div className="hero-content">
            <h1 className="hero-title">
              {heroMovie.title || heroMovie.name}
            </h1>
            <div className="hero-meta">
              {heroMovie.vote_average > 0 && (
                <span className="hero-rating">
                  {heroMovie.vote_average.toFixed(1)} Rating
                </span>
              )}
              {heroMovie.release_date && (
                <span className="hero-year">
                  {new Date(heroMovie.release_date).getFullYear()}
                </span>
              )}
            </div>
            <p className="hero-description">
              {truncateOverview(heroMovie.overview)}
            </p>
            <div className="hero-buttons">
              <button className="hero-btn play-btn">
                <span className="play-icon">▶</span> Play
              </button>
              <button className="hero-btn list-btn">
                <span className="info-icon">ℹ</span> More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className="movie-rows">
        <MovieRow title="Trending Now" movies={movies.trending} />
        <MovieRow title="Popular on KODFLIX" movies={movies.popular} />
        <MovieRow title="Top Rated" movies={movies.topRated} />
        <MovieRow title="Upcoming" movies={movies.upcoming} />
        <MovieRow title="Action Movies" movies={movies.action} />
        <MovieRow title="Comedy Movies" movies={movies.comedy} />
        <MovieRow title="TV Shows" movies={movies.tvShows} isLarge />
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; {new Date().getFullYear()} KODFLIX</p>
        <p>Data powered by TMDB</p>
      </footer>
    </div>
  );
};

export default Dashboard;
