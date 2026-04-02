import axios from "axios";
import { getCachedData, setCachedData } from "../utils/cache";
import { API_KEY, BASE_URL, GEO_URL } from "../constants/apiConstants";
import { calculateAverageTemp } from "../utils/weatherUtils";

if (!API_KEY) {
  throw new Error("Weather API key is not configured. Please set REACT_APP_WEATHER_API_KEY in your environment variables.");
}

export const getCurrentWeather = async (city, unit) => {
  if (!city || !unit) {
    throw new Error("City and unit are required for weather data.");
  }
  const cacheKey = `weather_${city}_${unit}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const res = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
    );
    if (res.status !== 200) {
      throw new Error(`Weather API error: ${res.status} ${res.statusText}`);
    }
    setCachedData(cacheKey, res.data);
    return res.data;
  } catch (error) {
    console.error("Error fetching current weather:", error.message);
    throw new Error("Failed to fetch current weather data. Please check your API key and network connection.");
  }
};

export const getForecast = async (city, unit) => {
  if (!city || !unit) {
    throw new Error("City and unit are required for forecast data.");
  }
  const cacheKey = `forecast_${city}_${unit}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const res = await axios.get(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
    );
    if (res.status !== 200) {
      throw new Error(`Forecast API error: ${res.status} ${res.statusText}`);
    }
    const data = res.data;
    data.averageTemp = calculateAverageTemp(data);
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error("Error fetching forecast:", error.message);
    throw new Error("Failed to fetch forecast data. Please check your API key and network connection.");
  }
};

export const searchCities = async (query) => {
  if (!query) {
    throw new Error("Query is required for city search.");
  }
  const cacheKey = `search_${query}`;
  const cached = getCachedData(cacheKey);
  if (cached) return cached;

  try {
    const res = await axios.get(
      `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`
    );
    if (res.status !== 200) {
      throw new Error(`City search API error: ${res.status} ${res.statusText}`);
    }
    setCachedData(cacheKey, res.data);
    return res.data;
  } catch (error) {
    console.error("Error searching cities:", error.message);
    throw new Error("Failed to search cities. Please check your API key and network connection.");
  }
};