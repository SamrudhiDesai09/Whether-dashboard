import React from 'react';
import { useSelector } from 'react-redux';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DetailsModal = ({ city, onClose }) => {
  const unit = useSelector(state => state.settings.unit);
  const forecast = useSelector(state => state.weather.forecast[city]);

  if (!forecast) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h2>{city} Forecast</h2>
          <p>Loading forecast...</p>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  }

  // Process forecast data
  const dailyForecast = [];
  const tempData = [];

  const grouped = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  Object.keys(grouped).slice(0, 5).forEach(date => {
    const dayData = grouped[date];
    const temps = dayData.map(d => d.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);
    const icon = dayData[0].weather[0].icon;
    const desc = dayData[0].weather[0].description;
    dailyForecast.push({
      date,
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      icon,
      desc
    });
  });

  // For chart, take next 24 hours (8 data points)
  forecast.list.slice(0, 8).forEach(item => {
    const time = new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    tempData.push({
      time,
      temp: Math.round(item.main.temp),
      humidity: item.main.humidity,
      wind: item.wind.speed
    });
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{city} - 5 Day Forecast</h2>

        <div className="daily-forecast">
          {dailyForecast.map((day, index) => (
            <div key={index} className="day-card">
              <p>{new Date(day.date).toLocaleDateString([], { weekday: 'short' })}</p>
              <img src={`http://openweathermap.org/img/wn/${day.icon}.png`} alt={day.desc} />
              <p>{day.maxTemp}° / {day.minTemp}°</p>
              <p>{day.desc}</p>
            </div>
          ))}
        </div>

        <h3>Temperature Trend (Next 24 Hours)</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis label={{ value: `Temperature (°${unit === 'metric' ? 'C' : 'F'})`, angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line type="monotone" dataKey="temp" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <h3>Detailed Stats</h3>
        <div className="stats">
          <div>Pressure: {forecast.list[0].main.pressure} hPa</div>
          <div>Humidity: {forecast.list[0].main.humidity}%</div>
          <div>Wind Speed: {forecast.list[0].wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</div>
          <div>Visibility: {forecast.list[0].visibility / 1000} km</div>
        </div>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default DetailsModal;