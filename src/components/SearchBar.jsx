import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite } from '../redux/favoritesSlice';
import { searchCities } from '../services/weatherApi';

const SearchBar = ({ onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.cities);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      try {
        const results = await searchCities(value);
        console.log('Search results:', results);
        setSuggestions(results);
      } catch (error) {
        console.error('Error fetching cities:', error);
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectCity = (city) => {
    console.log('Selected city from search:', city.name);
    if (onCitySelect) {
      onCitySelect(city.name); // Show details or temporarily display
    }
    setQuery('');
    setSuggestions([]);
  };

  const handleAddCity = () => {
    if (query.trim() && !favorites.includes(query.trim())) {
      console.log('Adding favorite directly:', query.trim());
      dispatch(addFavorite(query.trim()));
      setQuery('');
      setSuggestions([]);
    }
  };

  return (
    <div className="search-bar">
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Search for a city to view details..."
          value={query}
          onChange={handleInputChange}
        />
        <button onClick={handleAddCity} disabled={!query.trim()}>Add to Favorites</button>
      </div>
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((city, index) => (
            <li key={index} onClick={() => handleSelectCity(city)}>
              {city.name}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;