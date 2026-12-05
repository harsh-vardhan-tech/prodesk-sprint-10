import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StoreProvider } from '@/components/StoreProvider';
import { Navbar } from '@/components/Navbar';
import { MovieExplorer } from '@/components/MovieExplorer';
import { FavoritesView } from '@/components/FavoritesView';
import { FALLBACK_MOVIES_PAGE_1 } from '@/data/fallbackMovies';
import { fetchPopularMovies, fetchMovieById, matchMovieByMood } from '@/lib/tmdb';
import { generateMetadata } from '@/app/movie/[id]/page';
import { makeStore } from '@/store/store';
import { toggleFavorite, clearFavorites } from '@/store/favoritesSlice';
import { toggleGenre, setMinRating, setYearRange, setSortBy, resetFilters } from '@/store/filtersSlice';
import { toggleTheme } from '@/store/themeSlice';

function renderWithStore(ui) {
  return render(<StoreProvider>{ui}</StoreProvider>);
}

describe('Cine-Stream Sprint 10 Redux Toolkit & Filtering', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.add('dark');
  });

  it('handles Redux favorites, filters, and theme slices cleanly', () => {
    const store = makeStore();
    const movie = FALLBACK_MOVIES_PAGE_1[0];

    store.dispatch(toggleFavorite(movie));
    expect(store.getState().favorites.items.length).toBe(1);
    store.dispatch(toggleFavorite(movie));
    expect(store.getState().favorites.items.length).toBe(0);

    store.dispatch(toggleFavorite(movie));
    store.dispatch(clearFavorites());
    expect(store.getState().favorites.items.length).toBe(0);

    store.dispatch(toggleGenre(28));
    store.dispatch(setMinRating(8));
    store.dispatch(setYearRange('2020s'));
    store.dispatch(setSortBy('rating_desc'));
    expect(store.getState().filters.selectedGenres).toEqual([28]);
    expect(store.getState().filters.minRating).toBe(8);
    expect(store.getState().filters.yearRange).toBe('2020s');
    expect(store.getState().filters.sortBy).toBe('rating_desc');

    store.dispatch(resetFilters());
    expect(store.getState().filters.selectedGenres).toEqual([]);
    expect(store.getState().filters.minRating).toBe(0);

    expect(store.getState().theme.mode).toBe('dark');
    store.dispatch(toggleTheme());
    expect(store.getState().theme.mode).toBe('light');
  });

  it('fetches popular movies and builds dynamic metadata', async () => {
    const popular = await fetchPopularMovies(1);
    expect(popular.results.length).toBeGreaterThan(0);

    const movie = await fetchMovieById(157336);
    expect(movie.title).toBe('Interstellar');

    const meta = await generateMetadata({
      params: Promise.resolve({ id: '157336' }),
    });
    expect(meta.title).toBe('Interstellar (2014) | Cine-Stream');
  });

  it('filters movies in real time from sidebar Redux state', async () => {
    renderWithStore(
      <>
        <Navbar />
        <MovieExplorer initialMovies={FALLBACK_MOVIES_PAGE_1} initialTotalPages={5} />
      </>
    );

    expect(screen.getByText('The Substance')).toBeInTheDocument();
    expect(screen.getByText('Interstellar')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Animation' }));

    await waitFor(() => {
      expect(screen.getByText('Inside Out 2')).toBeInTheDocument();
      expect(screen.queryByText('The Substance')).not.toBeInTheDocument();
    });

    await userEvent.click(screen.getByRole('button', { name: /^reset$/i }));
    expect(screen.getByText('The Substance')).toBeInTheDocument();
  });

  it('persists favorites to localStorage via Redux StoreProvider', async () => {
    renderWithStore(
      <>
        <Navbar />
        <MovieExplorer initialMovies={FALLBACK_MOVIES_PAGE_1} initialTotalPages={5} />
        <FavoritesView />
      </>
    );

    const heartButton = screen.getByRole('button', {
      name: /add interstellar to favorites/i,
    });
    await userEvent.click(heartButton);

    const stored = JSON.parse(localStorage.getItem('cine_stream_favorites') || '[]');
    expect(stored.length).toBe(1);
    expect(stored[0].title).toBe('Interstellar');
  });

  it('toggles dark and light mode globally and saves theme in localStorage', async () => {
    renderWithStore(<Navbar />);

    const themeButton = screen.getByRole('button', { name: /toggle theme/i });
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    await userEvent.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('cine_stream_theme')).toBe('light');

    await userEvent.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('cine_stream_theme')).toBe('dark');
  });

  it('searches movies and matches mood heuristics', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    try {
      renderWithStore(
        <>
          <Navbar />
          <MovieExplorer initialMovies={FALLBACK_MOVIES_PAGE_1} initialTotalPages={5} />
        </>
      );

      const searchInput = screen.getByPlaceholderText(/search movies/i);
      await userEvent.type(searchInput, 'Godfather');

      await waitFor(
        () => {
          expect(screen.getByText('The Godfather')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      const title = await matchMovieByMood('I want a space movie');
      expect(title).toBe('Interstellar');
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
