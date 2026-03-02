const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper for API calls with credentials
const fetchWithCredentials = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Auth API
export const authAPI = {
  signup: (userData) => fetchWithCredentials(`${API_URL}/auth/signup`, {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  login: (credentials) => fetchWithCredentials(`${API_URL}/auth/login`, {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  logout: () => fetchWithCredentials(`${API_URL}/auth/logout`, {
    method: 'POST',
  }),

  getMe: () => fetchWithCredentials(`${API_URL}/auth/me`),
};

// Movies API
export const moviesAPI = {
  getTrending: () => fetchWithCredentials(`${API_URL}/movies/trending`),
  getPopular: () => fetchWithCredentials(`${API_URL}/movies/popular`),
  getTopRated: () => fetchWithCredentials(`${API_URL}/movies/top-rated`),
  getUpcoming: () => fetchWithCredentials(`${API_URL}/movies/upcoming`),
  getByGenre: (genreId) => fetchWithCredentials(`${API_URL}/movies/genre/${genreId}`),
  getTVShows: () => fetchWithCredentials(`${API_URL}/movies/tv-trending`),
  search: (query) => fetchWithCredentials(`${API_URL}/movies/search?query=${encodeURIComponent(query)}`),
  getDetails: (movieId) => fetchWithCredentials(`${API_URL}/movies/details/${movieId}`),
};

// My List API
export const myListAPI = {
  getList: () => fetchWithCredentials(`${API_URL}/movies/my-list`),
  addToList: (movieId, movieType = 'movie') => fetchWithCredentials(`${API_URL}/movies/my-list`, {
    method: 'POST',
    body: JSON.stringify({ movie_id: movieId, movie_type: movieType }),
  }),
  removeFromList: (movieId) => fetchWithCredentials(`${API_URL}/movies/my-list/${movieId}`, {
    method: 'DELETE',
  }),
};

// Image URLs
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const getBackdropUrl = (path) => {
  if (!path) return 'https://via.placeholder.com/1920x1080?text=No+Image';
  return `https://image.tmdb.org/t/p/original${path}`;
};
