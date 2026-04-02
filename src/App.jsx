import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentWeather, fetchForecast } from './redux/weatherSlice';
import CityCard from './components/CityCard';
import SearchBar from './components/SearchBar';
import DetailsModal from './components/DetailsModal';
import SettingsModal from './components/SettingsModal';
import LoginModal from './components/LoginModal';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { dashboardWeather } = useSelector(state => state.weather);
  const { unit } = useSelector(state => state.settings);
  const favorites = useSelector(state => state.favorites.cities);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const defaultCities = ["Delhi", "Mumbai", "Chennai"];
  const citiesToShow = favorites.length > 0 ? favorites : defaultCities;

  useEffect(() => {
    citiesToShow.forEach(city => {
      dispatch(fetchCurrentWeather(city));
    });
  }, [dispatch, unit, favorites]); // refetch when unit or favorites change

  // Auto refresh every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      citiesToShow.forEach(city => {
        dispatch(fetchCurrentWeather(city));
      });
    }, 60000); // 60 seconds

    return () => clearInterval(interval);
  }, [dispatch, citiesToShow]); // restart interval when cities change

  const handleCityClick = (city) => {
    setSelectedCity(city);
    setShowDetails(true);
    dispatch(fetchForecast(city));
    // Also fetch current weather to add/update the city card on dashboard
    dispatch(fetchCurrentWeather(city));
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedCity(null);
  };

  const handleOpenSettings = () => {
    setShowSettings(true);
  };

  const handleCloseSettings = () => {
    setShowSettings(false);
  };

  const handleOpenLogin = () => {
    setShowLogin(true);
  };

  const handleCloseLogin = () => {
    setShowLogin(false);
  };

  return (
    <div className="App">
      <header>
        <h1>Weather Analytics Dashboard</h1>
        <div className="header-controls">
          <SearchBar onCitySelect={handleCityClick} />
          <button onClick={handleOpenLogin} className="login-btn">👤 Login</button>
          <button onClick={handleOpenSettings} className="settings-btn">⚙️ Settings</button>
        </div>
      </header>
      <div className="dashboard">
        {dashboardWeather.map(item => (
          <CityCard
            key={item.city}
            city={item.city}
            weather={item.data}
            onDetailsClick={handleCityClick}
          />
        ))}
      </div>
      {showDetails && (
        <DetailsModal city={selectedCity} onClose={handleCloseDetails} />
      )}
      {showSettings && (
        <SettingsModal onClose={handleCloseSettings} />
      )}
      {showLogin && (
        <LoginModal onClose={handleCloseLogin} />
      )}
    </div>
  );
}

export default App;

