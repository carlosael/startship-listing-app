import React from 'react';
import {
  isFavorite,
  addToFavorites,
  removeFromFavorites,
} from '../utils/favorites';
import { generateStarshipImage } from '../utils/imageGenerator';
import likeSvg from '../assets/like.svg';
import unlikeSvg from '../assets/unlike.svg';

export default function StarshipCard({
  starship,
  onFavoriteChange,
  showNotes = false,
  notes = '',
  onNotesChange,
}) {
  const handleFavoriteClick = () => {
    if (isFavorite(starship.url)) {
      const updatedFavorites = removeFromFavorites(starship.url);
      onFavoriteChange?.(updatedFavorites);
    } else {
      const updatedFavorites = addToFavorites(starship);
      onFavoriteChange?.(updatedFavorites);
    }
  };

  const formatNumber = (value) => {
    if (value === 'unknown' || value === 'n/a' || !value) return 'Unknown';

    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const getRatingStars = () => {
    const rating = starship.hyperdrive_rating;
    if (rating === 'unknown' || rating === 'n/a') return 4;

    const numRating = parseFloat(rating);
    if (numRating <= 1) return 5;
    if (numRating <= 2) return 4;
    if (numRating <= 3) return 3;
    if (numRating <= 4) return 2;
    return 1;
  };

  const renderStars = () => {
    const rating = getRatingStars();
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= rating ? 'star filled' : 'star'}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className={`starship-card ${showNotes ? 'with-notes' : ''}`}>
      {showNotes ? (
        <>
          <div className='starship-content'>
            <div className='starship-info'>
              <div className='starship-header'>
                <h3 className='starship-name'>{starship.name}</h3>
                <p className='starship-manufacturer'>{starship.manufacturer}</p>
              </div>

              <div className='starship-rating'>{renderStars()}</div>

              <p className='starship-passengers'>
                Passengers: {formatNumber(starship.passengers)}
              </p>
            </div>

            <div className='starship-image'>
              <img
                src={generateStarshipImage(starship.url)}
                alt={starship.name}
                className='starship-img'
              />
              <button
                className='favorite-btn'
                onClick={handleFavoriteClick}
                title={
                  isFavorite(starship.url)
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
              >
                <img
                  src={isFavorite(starship.url) ? likeSvg : unlikeSvg}
                  alt={
                    isFavorite(starship.url)
                      ? 'Remove from favorites'
                      : 'Add to favorites'
                  }
                  className='favorite-icon'
                />
              </button>
            </div>
          </div>

          <div className='starship-notes'>
            <textarea
              value={notes}
              onChange={(e) => onNotesChange?.(starship.url, e.target.value)}
              placeholder='I love the design on this one! 🚀'
              className='notes-input'
            />
          </div>
        </>
      ) : (
        <>
          <div className='starship-info'>
            <div className='starship-header'>
              <h3 className='starship-name'>{starship.name}</h3>
              <p className='starship-manufacturer'>{starship.manufacturer}</p>
            </div>

            <div className='starship-rating'>{renderStars()}</div>

            <p className='starship-passengers'>
              Passengers: {formatNumber(starship.passengers)}
            </p>
          </div>

          <div className='starship-image'>
            <img
              src={generateStarshipImage(starship.url)}
              alt={starship.name}
              className='starship-img'
            />
            <button
              className='favorite-btn'
              onClick={handleFavoriteClick}
              title={
                isFavorite(starship.url)
                  ? 'Remove from favorites'
                  : 'Add to favorites'
              }
            >
              <img
                src={isFavorite(starship.url) ? likeSvg : unlikeSvg}
                alt={
                  isFavorite(starship.url)
                    ? 'Remove from favorites'
                    : 'Add to favorites'
                }
                className='favorite-icon'
              />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
