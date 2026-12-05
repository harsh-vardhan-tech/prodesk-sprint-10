import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  selectedGenres: [],
  minRating: 0,
  yearRange: 'all',
  sortBy: 'default',
  isMoodModalOpen: false,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    toggleGenre: (state, action) => {
      const genreId = action.payload;
      if (state.selectedGenres.includes(genreId)) {
        state.selectedGenres = state.selectedGenres.filter((id) => id !== genreId);
      } else {
        state.selectedGenres.push(genreId);
      }
    },
    setMinRating: (state, action) => {
      state.minRating = Number(action.payload);
    },
    setYearRange: (state, action) => {
      state.yearRange = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setMoodModalOpen: (state, action) => {
      state.isMoodModalOpen = Boolean(action.payload);
    },
    resetFilters: (state) => {
      state.searchQuery = '';
      state.selectedGenres = [];
      state.minRating = 0;
      state.yearRange = 'all';
      state.sortBy = 'default';
    },
  },
});

export const {
  setSearchQuery,
  toggleGenre,
  setMinRating,
  setYearRange,
  setSortBy,
  setMoodModalOpen,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
