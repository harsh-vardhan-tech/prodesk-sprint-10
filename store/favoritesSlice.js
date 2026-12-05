import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    hydrateFavorites: (state, action) => {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    toggleFavorite: (state, action) => {
      const movie = action.payload;
      const exists = state.items.some((item) => item.id === movie.id);
      if (exists) {
        state.items = state.items.filter((item) => item.id !== movie.id);
      } else {
        state.items.push(movie);
      }
    },
    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

export const { hydrateFavorites, toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
