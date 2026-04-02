import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addFavorite, removeFavorite } from '../redux/favoritesSlice';

const CityCard = ({ city, weather, onDetailsClick, className = 'accent-violet' }) => {
  const dispatch = useDispatch();
  const unit = useSelector(state => state.settings.unit);
  const favorites = useSelector(state => state.favorites.cities);
  const isFavorite = favorites.includes(city);

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); 
    if (isFavorite) {
      dispatch(removeFavorite(city));
    } else {
      dispatch(addFavorite(city));
    }
  };

  const handleCardClick = () => {
    if (onDetailsClick) {
      onDetailsClick(city);
    }
  };

  if (!weather) {
    return (
      <div className={`city-card ${className}`} onClick={handleCardClick}>
        <div className="card-header">
          <h3>{city}</h3>
          <button
            className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
            onClick={handleFavoriteClick}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        <p>Loading...</p>
      </div>
    );
  }

  const temp = Math.round(weather.main.temp);
  const description = weather.weather[0].description;
  const icon = weather.weather[0].icon;

  return (
    <div className={`city-card ${className}`} onClick={handleCardClick}>
      <div className="card-header">
        <h3>{city}</h3>
        <button
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={handleFavoriteClick}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <img
        src={`http://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
      />
      <p className="temp">{temp}°{unit === 'metric' ? 'C' : 'F'}</p>
      <p className="desc">{description}</p>
      <div className="details">
        <span>Humidity: {weather.main.humidity}%</span>
        <span>Wind: {weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</span>
      </div>
    </div>
  );
};

export default CityCard;


