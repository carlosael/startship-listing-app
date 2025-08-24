import React, { useState, useEffect } from 'react';
import { fetchStarships, searchStarships } from '../api/starships';
import { getFavorites } from '../utils/favorites';
import StarshipCard from '../components/StarshipCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';

export default function StarshipList() {
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const loadStarships = async (page = 1, query = '') => {
    setLoading(true);
    setError(null);

    try {
      let result;
      if (query) {
        result = await searchStarships(query);
      } else {
        result = await fetchStarships(page);
      }

      setStarships(result.starships);
      setHasNext(!!result.next);
      setHasPrev(!!result.previous);

      const itemsPerPage = 10;
      setTotalPages(Math.ceil(result.count / itemsPerPage));

      if (query) {
        setCurrentPage(1);
      } else {
        setCurrentPage(page);
      }
    } catch (err) {
      setError('Failed to load starships. Please try again.');
      console.error('Error loading starships:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStarships(currentPage, searchQuery);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    loadStarships(1, query);
  };

  const handlePageChange = (page) => {
    if (!searchQuery) {
      loadStarships(page);
    }
  };

  const handleFavoriteChange = (updatedFavorites) => {
    setFavorites(updatedFavorites);
  };

  if (loading) {
    return (
      <div className='page'>
        <div className='loading'>Loading starships...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='page'>
        <div className='error'>{error}</div>
        <button
          onClick={() => loadStarships(currentPage, searchQuery)}
          className='retry-btn'
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className='page'>
      <header className='page-header'>
        <h1>Starship List</h1>
        <SearchBar onSearch={handleSearch} placeholder='Search' />
      </header>

      {searchQuery && (
        <div className='search-results-info'>
          {starships.length > 0
            ? `Found ${starships.length} starships matching "${searchQuery}"`
            : `No starships found matching "${searchQuery}"`}
        </div>
      )}

      <div className='starships-grid'>
        {starships.map((starship) => (
          <StarshipCard
            key={starship.url}
            starship={starship}
            onFavoriteChange={handleFavoriteChange}
          />
        ))}
      </div>

      {starships.length === 0 && !searchQuery && (
        <div className='empty-state'>
          <p>No starships available.</p>
        </div>
      )}

      {!searchQuery && starships.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          hasNext={hasNext}
          hasPrev={hasPrev}
        />
      )}
    </div>
  );
}
