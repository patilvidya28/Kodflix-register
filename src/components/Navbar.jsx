import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { moviesAPI } from '../api/api';
import '../styles/Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      try {
        const results = await moviesAPI.search(searchQuery);
        // Handle search results - could navigate to search page
        console.log('Search results:', results);
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-left">
        <div className="navbar-logo" onClick={() => navigate('/dashboard')}>
          KODFLIX
        </div>
        <ul className="navbar-links">
          <li onClick={() => navigate('/dashboard')}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
        </ul>
      </div>

      <div className="navbar-right">
        <div className={`search-container ${showSearch ? 'active' : ''}`}>
          <button
            className="search-btn"
            onClick={() => setShowSearch(!showSearch)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          {showSearch && (
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Titles, people, genres"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
            </form>
          )}
        </div>

        <div className="navbar-profile">
          <div
            className="profile-trigger"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="profile-arrow">▼</span>
          </div>

          {showProfile && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <p className="profile-name">{user?.full_name}</p>
                <p className="profile-email">{user?.email}</p>
              </div>
              <div className="profile-divider"></div>
              <button className="logout-btn" onClick={handleLogout}>
                Sign out of KODFLIX
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
