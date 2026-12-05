import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mode: 'dark',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    hydrateTheme: (state, action) => {
      state.mode = action.payload === 'light' ? 'light' : 'dark';
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
    setTheme: (state, action) => {
      state.mode = action.payload === 'light' ? 'light' : 'dark';
    },
  },
});

export const { hydrateTheme, toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
