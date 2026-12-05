"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Film, Heart, Sparkles, Search, X, Sun, Moon } from 'lucide-react';
import { setSearchQuery, setMoodModalOpen } from '@/store/filtersSlice';
import { toggleTheme } from '@/store/themeSlice';

export function Navbar() {
  const dispatch = useDispatch();
  const favoritesCount = useSelector((state) => state.favorites.items.length);
  const searchQuery = useSelector((state) => state.filters.searchQuery);
  const themeMode = useSelector((state) => state.theme.mode);

  const pathname = usePathname();
  const router = useRouter();
  const isFavoritesRoute = pathname === '/favorites';
  const isMoviesRoute = pathname === '/movie';

  const handleSearchInput = (value) => {
    dispatch(setSearchQuery(value));
    if (pathname !== '/' && pathname !== '/movie' && value.trim()) {
      router.push('/');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (pathname !== '/' && pathname !== '/movie') {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#141414]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center space-x-5">
          <Link
            href="/"
            onClick={() => dispatch(setSearchQuery(''))}
            className="flex items-center space-x-2 group"
          >
            <div className="w-9 h-9 rounded bg-[#e50914] flex items-center justify-center text-white shadow-lg shadow-red-950/30 group-hover:scale-105 transition-transform">
              <Film className="w-5 h-5" />
            </div>
            <span className="text-lg sm:text-2xl font-black tracking-wider text-zinc-900 dark:text-white uppercase">
              CINE<span className="text-[#e50914]">-STREAM</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
            <Link
              href="/"
              className={`transition-colors ${
                pathname === '/'
                  ? 'text-zinc-900 dark:text-white font-semibold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/movie"
              className={`transition-colors ${
                isMoviesRoute
                  ? 'text-zinc-900 dark:text-white font-semibold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Movies
            </Link>
          </nav>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-2.5 flex-1 justify-end">
          {!isFavoritesRoute && (
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Search movies..."
                  className="w-32 sm:w-52 md:w-64 pl-9 pr-8 py-1.5 bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-300 dark:border-zinc-700 rounded-full text-sm text-zinc-900 dark:text-white placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] transition-all"
                />
                <Search className="w-4 h-4 text-zinc-500 dark:text-zinc-400 absolute left-3 top-2.5 pointer-events-none" />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => dispatch(setSearchQuery(''))}
                    className="absolute right-2.5 top-2.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}

          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => dispatch(toggleTheme())}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm font-medium hover:border-zinc-400 dark:hover:border-zinc-500 transition-all cursor-pointer"
          >
            {themeMode === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
            <span className="hidden lg:inline">{themeMode === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => dispatch(setMoodModalOpen(true))}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-900/70 dark:to-indigo-900/70 border border-purple-500/40 text-white dark:text-purple-200 text-xs sm:text-sm font-medium hover:opacity-95 transition-all shadow-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-purple-200 dark:text-purple-400" />
            <span className="hidden md:inline">AI Mood</span>
            <span className="md:hidden">Mood</span>
          </button>

          <Link
            href="/favorites"
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
              isFavoritesRoute
                ? 'bg-[#e50914] text-white border-[#e50914]'
                : 'bg-zinc-100 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-current text-[#e50914]' : ''} ${
                isFavoritesRoute ? 'text-white fill-current' : ''
              }`}
            />
            <span className="hidden sm:inline">Favorites</span>
            {favoritesCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 text-xs rounded-full font-mono">
                {favoritesCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
