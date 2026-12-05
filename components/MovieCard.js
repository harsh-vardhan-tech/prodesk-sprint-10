"use client";

import { memo, useCallback } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, Star } from 'lucide-react';
import { getPosterUrl } from '@/lib/tmdb';
import { toggleFavorite } from '@/store/favoritesSlice';
import { MoviePoster } from '@/components/MoviePoster';

export const MovieCard = memo(function MovieCard({ movie }) {
  const dispatch = useDispatch();
  const favorite = useSelector((state) =>
    state.favorites.items.some((item) => item.id === movie.id)
  );

  const releaseYear = movie.release_date
    ? String(movie.release_date).slice(0, 4)
    : 'N/A';

  const posterUrl = getPosterUrl(movie.poster_path);

  const handleToggleFavorite = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      dispatch(toggleFavorite(movie));
    },
    [dispatch, movie]
  );

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group relative bg-white dark:bg-zinc-900 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/80 cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[2/3] w-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <MoviePoster
          src={posterUrl}
          alt={movie.title}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <button
          type="button"
          aria-label={favorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/90 transition-all z-10 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              favorite ? 'fill-[#e50914] text-[#e50914]' : 'text-zinc-200 hover:text-white'
            }`}
          />
        </button>

        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-[11px] font-semibold text-amber-400 flex items-center space-x-1">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{movie.vote_average ? Number(movie.vote_average).toFixed(1) : 'NR'}</span>
        </div>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight line-clamp-1 group-hover:text-[#e50914] transition-colors">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between mt-1 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
          <span>{releaseYear}</span>
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {movie.vote_count ? `${movie.vote_count.toLocaleString()} votes` : ''}
          </span>
        </div>
      </div>
    </Link>
  );
});
