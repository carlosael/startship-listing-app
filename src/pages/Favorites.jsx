import React, { useState, useEffect } from 'react';
import {
  getFavorites,
  removeFromFavorites,
  getNotes,
  saveNotes,
} from '../utils/favorites';
import StarshipCard from '../components/StarshipCard';
import SearchBar from '../components/SearchBar';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [filteredFavorites, setFilteredFavorites] = useState([]);
  const [notes, setNotes] = useState({});
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadFavorites = () => {
      const favs = getFavorites();
      setFavorites(favs);
      setFilteredFavorites(favs);

      const notesMap = {};
      favs.forEach((starship) => {
        notesMap[starship.url] = getNotes(starship.url);
      });
      setNotes(notesMap);
    };

    loadFavorites();
  }, []);

  const handleFavoriteChange = (updatedFavorites) => {
    setFavorites(updatedFavorites);

    if (searchQuery) {
      const filtered = updatedFavorites.filter(
        (starship) =>
          starship.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          starship.manufacturer
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      );
      setFilteredFavorites(filtered);
    } else {
      setFilteredFavorites(updatedFavorites);
    }
  };

  const handleNotesChange = (starshipUrl, noteText) => {
    setNotes((prev) => ({
      ...prev,
      [starshipUrl]: noteText,
    }));

    saveNotes(starshipUrl, noteText);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim()) {
      const filtered = favorites.filter(
        (starship) =>
          starship.name.toLowerCase().includes(query.toLowerCase()) ||
          starship.manufacturer.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredFavorites(filtered);
    } else {
      setFilteredFavorites(favorites);
    }
  };

  return (
    <div className='page'>
      <header className='page-header'>
        <div className='header-with-back'>
          <button
            className='back-btn'
            onClick={() => window.history.back()}
            title='Back to Starship List'
          >
            ←
          </button>
          <h1>Favorites</h1>
        </div>
        <SearchBar onSearch={handleSearch} placeholder='Search' />
      </header>

      {searchQuery && (
        <div className='search-results-info'>
          {filteredFavorites.length > 0
            ? `Found ${filteredFavorites.length} favorites matching "${searchQuery}"`
            : `No favorites found matching "${searchQuery}"`}
        </div>
      )}

      <div className='starships-grid'>
        {filteredFavorites.map((starship) => (
          <StarshipCard
            key={starship.url}
            starship={starship}
            onFavoriteChange={handleFavoriteChange}
            showNotes={true}
            notes={notes[starship.url] || ''}
            onNotesChange={handleNotesChange}
          />
        ))}
      </div>

      {filteredFavorites.length === 0 && !searchQuery && (
        <div className='empty-state'>
          <div className='empty-icon'>♥</div>
          <h3>No favorites yet</h3>
          <p>Start adding starships to your favorites from the main list!</p>
        </div>
      )}

      {filteredFavorites.length === 0 && searchQuery && (
        <div className='empty-state'>
          <p>No favorites match your search.</p>
        </div>
      )}
    </div>
  );
}
