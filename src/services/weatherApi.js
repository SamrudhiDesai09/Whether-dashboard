import axios from "axios";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
console.log("WEATHER KEY:", process.env.REACT_APP_WEATHER_API_KEY);
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

// Simple cache
const cache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, { data, timestamp: Date.now() });
};

export const getCurrentWeather = async (city, unit) => {
  const cacheKey = `weather_${city}_${unit}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const res = await axios.get(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
  );
  setCachedData(cacheKey, res.data);
  return res.data;
};

export const getForecast = async (city, unit) => {
  const cacheKey = `forecast_${city}_${unit}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const res = await axios.get(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
  );
  setCachedData(cacheKey, res.data);
  return res.data;
};

export const searchCities = async (query) => {
  const cacheKey = `search_${query}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  const res = await axios.get(
    `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`
  );
  setCachedData(cacheKey, res.data);
  return res.data;
};