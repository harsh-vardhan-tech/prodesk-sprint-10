"use client";

import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/store/store';
import { hydrateFavorites } from '@/store/favoritesSlice';
import { hydrateTheme } from '@/store/themeSlice';

const FAVORITES_KEY = 'cine_stream_favorites';
const THEME_KEY = 'cine_stream_theme';

function applyThemeToDocument(mode) {
  const root = document.documentElement;
  if (mode === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}

export function StoreProvider({ children }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (savedFavorites) {
        store.dispatch(hydrateFavorites(JSON.parse(savedFavorites)));
      }
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        store.dispatch(hydrateTheme(savedTheme));
        applyThemeToDocument(savedTheme);
      } else {
        applyThemeToDocument(store.getState().theme.mode);
      }
    } catch {
      applyThemeToDocument('dark');
    }

    let previousFavorites = store.getState().favorites.items;
    let previousTheme = store.getState().theme.mode;

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();

      if (state.favorites.items !== previousFavorites) {
        previousFavorites = state.favorites.items;
        try {
          localStorage.setItem(FAVORITES_KEY, JSON.stringify(previousFavorites));
        } catch {
        }
      }

      if (state.theme.mode !== previousTheme) {
        previousTheme = state.theme.mode;
        applyThemeToDocument(previousTheme);
        try {
          localStorage.setItem(THEME_KEY, previousTheme);
        } catch {
        }
      }
    });

    return () => unsubscribe();
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
