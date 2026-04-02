import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit } from '../redux/settingsSlice';

const SettingsModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const { unit } = useSelector(state => state.settings);

  const handleToggleUnit = () => {
    dispatch(toggleUnit());
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>Settings</h2>

        <div className="setting-item">
          <label>Temperature Unit:</label>
          <button onClick={handleToggleUnit} className="toggle-btn">
            {unit === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'} ↔ {unit === 'metric' ? 'Fahrenheit (°F)' : 'Celsius (°C)'}
          </button>
        </div>

        <div className="setting-item">
          <p>Auto-refresh: Data updates every 60 seconds</p>
        </div>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default SettingsModal;