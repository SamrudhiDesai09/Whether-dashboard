import React from 'react';
import { useSelector } from 'react-redux';
import CityCard from '../components/CityCard';

const Dashboard = ({ onCityClick }) => {
  const { dashboardWeather } = useSelector(state => state.weather);

  return (
    <div className="dashboard">
      <h2>Weather Dashboard</h2>
      <div className="cities-grid">
        {dashboardWeather.map(item => (
          <CityCard
            key={item.city}
            city={item.city}
            weather={item.data}
            onDetailsClick={onCityClick}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;