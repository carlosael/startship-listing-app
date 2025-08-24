import React, { useState } from 'react';

export default function SearchBar({ onSearch, placeholder = 'Search' }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm.trim());
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value === '') {
      onSearch('');
    }
  };

  return (
    <form className='search-bar' onSubmit={handleSubmit}>
      <div className='search-input-container'>
        <span className='search-icon'>🔍</span>
        <input
          type='text'
          value={searchTerm}
          onChange={handleChange}
          placeholder={placeholder}
          className='search-input'
        />
      </div>
    </form>
  );
}
