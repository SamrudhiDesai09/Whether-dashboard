import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCurrentWeather, getForecast } from "../services/weatherApi";

export const fetchCurrentWeather = createAsyncThunk(
  'weather/fetchCurrentWeather',
  async (city, { getState, rejectWithValue }) => {
    const unit = getState().settings.unit;
    try {
      console.log('Fetching weather for:', city, 'unit:', unit);
      const data = await getCurrentWeather(city, unit);
      console.log('Weather data:', data);
      return { city, data };
    } catch (error) {
      console.error('Error fetching weather:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const fetchForecast = createAsyncThunk(
  'weather/fetchForecast',
  async (city, { getState, rejectWithValue }) => {
    const unit = getState().settings.unit;
    try {
      const data = await getForecast(city, unit);
      return { city, data };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    cities: [],
    selectedCity: null,
    forecast: {},
    dashboardWeather: [], // array of {city, data}
  },
  reducers: {
    setCities: (state, action) => {
      state.cities = action.payload;
    },
    setSelectedCity: (state, action) => {
      state.selectedCity = action.payload;
    },
    setForecast: (state, action) => {
      state.forecast = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCurrentWeather.fulfilled, (state, action) => {
      const { city, data } = action.payload;
      const existingIndex = state.dashboardWeather.findIndex(item => item.city === city);
      if (existingIndex >= 0) {
        state.dashboardWeather[existingIndex] = { city, data };
      } else {
        state.dashboardWeather.push({ city, data });
      }
    });
    builder.addCase(fetchForecast.fulfilled, (state, action) => {
      const { city, data } = action.payload;
      state.forecast[city] = data;
    });
  },
});

export const { setCities, setSelectedCity, setForecast } =
  weatherSlice.actions;
export default weatherSlice.reducer;