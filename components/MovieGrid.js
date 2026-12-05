import { memo } from 'react';
import { Film, Loader2 } from 'lucide-react';
import { MovieCard } from '@/components/MovieCard';

export const MovieGrid = memo(function MovieGrid({
  movies,
  isLoading,
  isLoadingMore = false,
  observerRef,
  hasMore = false,
}) {
  if (isLoading && movies.length === 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[2/3] bg-zinc-200 dark:bg-zinc-900 rounded-lg animate-pulse border border-zinc-300 dark:border-zinc-800"
          />
        ))}
      </div>
    );
  }

  if (!isLoading && movies.length === 0) {
    return (
      <div className="text-center py-20 px-4 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200 dark:border-zinc-800 my-4">
        <Film className="w-12 h-12 text-zinc-400 dark:text-zinc-600 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">No movies found</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
          Try clearing or adjusting your active sidebar filters or search query.
        </p>
      </div>
    );
  }

  return (
    <section aria-label="Movies Catalog">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {observerRef && hasMore && (
        <div
          ref={observerRef}
          className="w-full py-10 flex items-center justify-center text-zinc-500 dark:text-zinc-400"
        >
          {isLoadingMore ? (
            <div className="flex items-center space-x-2 text-sm font-medium">
              <Loader2 className="w-5 h-5 animate-spin text-[#e50914]" />
              <span>Loading more movies...</span>
            </div>
          ) : (
            <div className="h-6" />
          )}
        </div>
      )}
    </section>
  );
});
