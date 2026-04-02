import React from 'react';
import { useSelector } from 'react-redux';
import CityCard from '../components/CityCard';

const Dashboard = ({ onCityClick }) => {
  const { dashboardWeather } = useSelector(state => state.weather);

  const getCardClass = (index) => {
    const classes = ['accent-violet', 'accent-sky', 'accent-orange'];
    return classes[index % classes.length];
  };

  return (
    <div className="dashboard">
      <h2>Weather Analytics Dashboard</h2>
      <div className="cities-grid">
        {dashboardWeather.map((item, index) => (
          <CityCard
            key={item.city}
            city={item.city}
            weather={item.data}
            onDetailsClick={onCityClick}
            className={getCardClass(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;