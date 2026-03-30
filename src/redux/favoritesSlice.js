import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    cities: JSON.parse(localStorage.getItem("favorites")) || [],
  },
  reducers: {
    addFavorite: (state, action) => {
      state.cities.push(action.payload);
      localStorage.setItem("favorites", JSON.stringify(state.cities));
    },
    removeFavorite: (state, action) => {
      state.cities = state.cities.filter(
        (city) => city !== action.payload
      );
      localStorage.setItem("favorites", JSON.stringify(state.cities));
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;