import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';
import viewFavoritesSvg from '../assets/view-favorites.svg';
import starshipListWhiteSvg from '../assets/startship-list-white.svg';
import starshipListRedSvg from '../assets/startship-list-red.svg';
import favoritesWhiteSvg from '../assets/favorites-white.svg';
import favoritesRedSvg from '../assets/favorites-red.svg';

export default function Navigation() {
  const location = useLocation();

  return (
    <nav className='navigation'>
      <div className='nav-brand'>
        <Link to='/' className='brand-link'>
          <img src={logoSvg} alt='Starship List' className='brand-logo' />
        </Link>
      </div>

      <div className='nav-actions'>
        <Link
          to='/favorites'
          className={`nav-link ${
            location.pathname === '/favorites' ? 'active' : ''
          }`}
        >
          <img
            src={viewFavoritesSvg}
            alt='View Favorites'
            className='view-favorites-svg'
          />
        </Link>
      </div>
    </nav>
  );
}

export function MobileNavigation() {
  const location = useLocation();
  const isStarshipListActive =
    location.pathname === '/' || location.pathname === '/starships';
  const isFavoritesActive = location.pathname === '/favorites';

  return (
    <nav className='mobile-navigation'>
      <Link
        to='/'
        className={`mobile-nav-item ${isStarshipListActive ? 'active' : ''}`}
      >
        <img
          src={isStarshipListActive ? starshipListRedSvg : starshipListWhiteSvg}
          alt='Starship List'
          className='mobile-nav-svg'
        />
      </Link>

      <Link
        to='/favorites'
        className={`mobile-nav-item ${isFavoritesActive ? 'active' : ''}`}
      >
        <img
          src={isFavoritesActive ? favoritesRedSvg : favoritesWhiteSvg}
          alt='Favorites'
          className='mobile-nav-svg'
        />
      </Link>
    </nav>
  );
}
