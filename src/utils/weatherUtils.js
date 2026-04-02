// Weather utility functions

export const calculateAverageTemp = (forecastData) => {
  if (!forecastData || !forecastData.list) return null;
  const temps = forecastData.list.map(item => item.main.temp);
  const sum = temps.reduce((acc, temp) => acc + temp, 0);
  return sum / temps.length;
};

export const getWeatherIconUrl = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};