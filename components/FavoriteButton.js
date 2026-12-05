"use client";

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import { toggleFavorite } from '@/store/favoritesSlice';

export function FavoriteButton({ movie }) {
  const dispatch = useDispatch();
  const favorite = useSelector((state) =>
    state.favorites.items.some((item) => item.id === movie.id)
  );

  const handleToggle = useCallback(() => {
    dispatch(toggleFavorite(movie));
  }, [dispatch, movie]);

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
        favorite
          ? 'bg-[#e50914] text-white border-[#e50914] shadow-lg shadow-red-950/30'
          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 border-zinc-300 dark:border-zinc-700 hover:border-zinc-500 dark:hover:bg-zinc-800'
      }`}
    >
      <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
      <span>{favorite ? 'Saved in Favorites' : 'Add to Favorites'}</span>
    </button>
  );
}
