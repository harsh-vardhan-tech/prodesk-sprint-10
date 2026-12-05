"use client";

import { useCallback } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, Film, ArrowLeft, Trash2 } from 'lucide-react';
import { clearFavorites } from '@/store/favoritesSlice';
import { MovieCard } from '@/components/MovieCard';

export function FavoritesView() {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const handleClearAll = useCallback(() => {
    dispatch(clearFavorites());
  }, [dispatch]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <Link
            href="/"
            className="inline-flex items-center text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Explore
          </Link>
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 fill-[#e50914] text-[#e50914]" />
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              My Favorites
            </h1>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Managed by Redux Toolkit and synced to browser localStorage.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-xs font-mono text-zinc-600 dark:text-zinc-400 px-3 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full">
            {favorites.length} {favorites.length === 1 ? 'Title Saved' : 'Titles Saved'}
          </div>
          {favorites.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center space-x-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-red-300 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-24 px-4 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200 dark:border-zinc-800">
          <Film className="w-14 h-14 text-zinc-400 dark:text-zinc-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">Your Watchlist is Empty</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mb-6">
            Click the heart icon on any movie poster to add it to your Redux favorites slice.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#e50914] text-white text-sm font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-950/30"
          >
            Explore Popular Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
