import React, { useState } from 'react';
import { getImageUrl, getBackdropUrl } from '../api/api';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, isLarge = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  const title = movie?.title || movie?.name || 'Untitled';
  const imageUrl = isLarge
    ? getImageUrl(movie?.poster_path)
    : getBackdropUrl(movie?.backdrop_path) || getImageUrl(movie?.poster_path);

  return (
    <div
      className={`movie-card ${isLarge ? 'large' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={imageUrl}
        alt={title}
        loading="lazy"
      />
      
      {isHovered && (
        <div className="movie-card-overlay">
          <div className="movie-card-info">
            <h3>{title}</h3>
            {movie.vote_average > 0 && (
              <span className="movie-rating">
                {movie.vote_average.toFixed(1)} ⭐
              </span>
            )}
            <div className="movie-card-buttons">
              <button className="card-btn play">
                <span>▶</span>
              </button>
              <button className="card-btn add">
                <span>+</span>
              </button>
              <button className="card-btn like">
                <span>👍</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
