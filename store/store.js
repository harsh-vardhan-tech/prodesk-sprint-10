import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '@/store/favoritesSlice';
import filtersReducer from '@/store/filtersSlice';
import themeReducer from '@/store/themeSlice';

export function makeStore() {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
      filters: filtersReducer,
      theme: themeReducer,
    },
    devTools: true,
  });
}
