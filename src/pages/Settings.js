import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit, toggleDarkMode } from '../redux/settingsSlice';

const Settings = () => {
  const dispatch = useDispatch();
  const { unit, darkMode } = useSelector(state => state.settings);

  const handleToggleUnit = () => {
    dispatch(toggleUnit());
  };

  const handleToggleDarkMode = () => {
    dispatch(toggleDarkMode());
  };

  return (
    <div className="settings-page">
      <h2>Settings</h2>

      <div className="setting-item">
        <label>Temperature Unit:</label>
        <button onClick={handleToggleUnit} className="toggle-btn">
          {unit === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'} ↔ {unit === 'metric' ? 'Fahrenheit (°F)' : 'Celsius (°C)'}
        </button>
      </div>

      <div className="setting-item">
        <label>Theme:</label>
        <button onClick={handleToggleDarkMode} className="toggle-btn">
          {darkMode ? 'Dark Mode' : 'Light Mode'} ↔ {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <div className="setting-item">
        <p>Auto-refresh: Data updates every 60 seconds</p>
      </div>
    </div>
  );
};

export default Settings;