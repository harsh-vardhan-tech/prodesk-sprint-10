"use client";

import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SlidersHorizontal, RotateCcw, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { GENRE_OPTIONS, YEAR_OPTIONS, SORT_OPTIONS } from '@/data/genres';
import {
  toggleGenre,
  setMinRating,
  setYearRange,
  setSortBy,
  resetFilters,
} from '@/store/filtersSlice';

export function FilterSidebar({ totalCount, visibleCount }) {
  const dispatch = useDispatch();
  const { selectedGenres, minRating, yearRange, sortBy, searchQuery } = useSelector(
    (state) => state.filters
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCount =
    selectedGenres.length +
    (minRating > 0 ? 1 : 0) +
    (yearRange !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const handleToggleGenre = useCallback(
    (genreId) => {
      dispatch(toggleGenre(genreId));
    },
    [dispatch]
  );

  const handleRatingChange = useCallback(
    (e) => {
      dispatch(setMinRating(e.target.value));
    },
    [dispatch]
  );

  const handleYearChange = useCallback(
    (value) => {
      dispatch(setYearRange(value));
    },
    [dispatch]
  );

  const handleSortChange = useCallback(
    (e) => {
      dispatch(setSortBy(e.target.value));
    },
    [dispatch]
  );

  const handleReset = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:hidden mb-3">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-900 dark:text-white shadow-sm cursor-pointer"
        >
          <span className="flex items-center space-x-2">
            <SlidersHorizontal className="w-4 h-4 text-[#e50914]" />
            <span>Filters {activeCount > 0 ? `(${activeCount})` : ''}</span>
          </span>
          {mobileOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <div
        className={`${
          mobileOpen ? 'block' : 'hidden'
        } lg:block lg:sticky lg:top-20 p-4 rounded-xl bg-white dark:bg-zinc-900/95 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-5`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-4 h-4 text-[#e50914]" />
            <h2 className="text-sm font-bold text-zinc-900 dark:text-white">Filters</h2>
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center space-x-1 text-xs font-medium text-[#e50914] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
          Showing {visibleCount} of {totalCount} movies
        </p>

        <div>
          <label
            htmlFor="sort-select"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2"
          >
            Sort By
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={handleSortChange}
            className="w-full px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#e50914]"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="rating-range"
              className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
            >
              Minimum Rating
            </label>
            <span className="inline-flex items-center text-xs font-bold text-amber-500 dark:text-amber-400">
              <Star className="w-3 h-3 fill-amber-400 mr-1" />
              {minRating > 0 ? `${minRating.toFixed(1)}+` : 'Any'}
            </span>
          </div>
          <input
            id="rating-range"
            type="range"
            min="0"
            max="9"
            step="0.5"
            value={minRating}
            onChange={handleRatingChange}
            className="w-full accent-[#e50914] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
            <span>0.0</span>
            <span>4.5</span>
            <span>9.0</span>
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Release Era
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
            {YEAR_OPTIONS.map((option) => {
              const active = yearRange === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleYearChange(option.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#e50914] text-white border-[#e50914]'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Category / Genre
          </span>
          <div className="flex flex-wrap gap-1.5">
            {GENRE_OPTIONS.map((genre) => {
              const selected = selectedGenres.includes(genre.id);
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => handleToggleGenre(genre.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#e50914] text-white border-[#e50914] shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
                  }`}
                >
                  {genre.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
