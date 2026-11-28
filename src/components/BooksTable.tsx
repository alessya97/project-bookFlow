import { useRef } from 'react';
import { Mic, MoreHorizontal, Search, X } from 'lucide-react';
import { Book, ShelfListType } from '../types/book';

interface BooksTableProps {
  books: Book[];
  activeShelf: ShelfListType;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string | null;
  selectedTag: string | null;
  onClearFilters: () => void;
  selectedBookId: string | null;
  onSelectBook: (book: Book) => void;
  onOpenMobileFilters: () => void;
}

export function BooksTable({
  books,
  activeShelf,
  searchQuery,
  onSearchChange,
  selectedGenre,
  selectedTag,
  onClearFilters,
  selectedBookId,
  onSelectBook,
  onOpenMobileFilters,
}: BooksTableProps) {
  const desktopSearchRef = useRef<HTMLInputElement>(null);
  const hasActiveFilters = Boolean(searchQuery.trim() || selectedGenre || selectedTag);

  return (
    <section
      aria-label="Books catalog"
      className="flex flex-1 flex-col min-w-0 px-4 pt-5 pb-28 sm:px-7 lg:px-8 lg:pt-7 lg:pb-8"
    >
      {/* Desktop Header */}
      <header className="hidden lg:flex items-center justify-between gap-4 pb-6">
        <div className="flex items-baseline gap-3 min-w-0">
          <h1 className="text-[28px] font-bold tracking-tight text-[#171717] whitespace-nowrap">
            {activeShelf === 'wishlist' ? 'Wishlist' : 'Read'}
          </h1>
          {(selectedGenre || selectedTag) && (
            <div className="flex items-center gap-2 text-[12.5px] text-[#6E6E6A] truncate">
              <span aria-hidden="true">·</span>
              <span className="truncate font-medium text-[#3A3A37]">
                {selectedGenre || selectedTag}
              </span>
              <button
                type="button"
                onClick={onClearFilters}
                className="text-[#6B21A8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Desktop Pill Search */}
        <div className="relative flex items-center w-[260px] xl:w-[290px] shrink-0">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8C8C86]" />
          <input
            ref={desktopSearchRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            aria-label="Search books by title, author, or genre"
            className="w-full rounded-full border border-[#D4D4CE] bg-transparent py-2 pl-10 pr-9 text-[13.5px] text-[#171717] placeholder:text-[#9A9A94] focus:border-[#9E9E96] focus:outline-none transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 flex h-6 w-6 items-center justify-center rounded-full text-[#73736E] hover:bg-black/5 hover:text-[#171717] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => desktopSearchRef.current?.focus()}
              aria-label="Focus search"
              className="absolute right-3 flex h-6 w-6 items-center justify-center rounded-full text-[#8C8C86] hover:text-[#171717] cursor-pointer"
            >
              <Mic className="h-4 w-4 stroke-[1.75]" />
            </button>
          )}
        </div>
      </header>

      {/* Mobile Header */}
      <header className="flex lg:hidden items-center justify-between gap-4 pb-4 border-b border-[#E2E2DC]">
        <div className="min-w-0">
          <h1 className="text-[30px] font-bold tracking-tight leading-none text-[#171717]">
            {activeShelf === 'wishlist' ? 'WishList' : 'Read'}
          </h1>
          {(selectedGenre || selectedTag || searchQuery.trim()) && (
            <div className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#6E6E6A]">
              <span className="truncate">
                {[selectedGenre, selectedTag, searchQuery.trim()]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
              <button
                type="button"
                onClick={onClearFilters}
                className="font-medium text-[#6B21A8] shrink-0 cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenMobileFilters}
          aria-label="Search and filter genres"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EBEBE6] text-[#171717] hover:bg-[#E0E0DA] active:scale-95 transition-all cursor-pointer"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </header>

      {/* Catalog Table */}
      <div className="flex-1 overflow-x-auto">
        {books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-[15px] font-semibold text-[#171717]">
              No matching books found
            </p>
            <p className="mt-1 max-w-xs text-[13px] text-[#73736E]">
              {hasActiveFilters
                ? 'Try clearing your search or genre filter to see your saved titles.'
                : 'Use Your smart bookshelf to analyze and add your first book.'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="mt-4 rounded-full bg-[#1C1C1B] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#323230] transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DCDCD6]">
                <th
                  scope="col"
                  className="w-11 sm:w-14 py-3 pr-2 text-[11px] font-semibold uppercase tracking-wide text-[#171717]"
                >
                  <span className="sr-only">Index</span>
                </th>
                <th
                  scope="col"
                  className="py-3 pr-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-wide text-[#171717]"
                >
                  Title
                </th>
                <th
                  scope="col"
                  className="py-3 px-2 sm:px-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-wide text-[#171717]"
                >
                  Author
                </th>
                <th
                  scope="col"
                  className="py-3 pl-2 sm:pl-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-wide text-[#171717]"
                >
                  Genre
                </th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, idx) => {
                const isSelected = selectedBookId === book.id;
                return (
                  <tr
                    key={book.id}
                    onClick={() => onSelectBook(book)}
                    className={`group border-b border-[#E3E3DD] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#E8E8E2]/80'
                        : 'hover:bg-[#EAEAE4]/60'
                    }`}
                  >
                    <td className="py-3 pr-2 align-middle font-mono text-[12.5px] sm:text-[13px] font-semibold tabular-nums text-[#171717] whitespace-nowrap">
                      [ {idx + 1} ]
                    </td>
                    <td
                      className={`py-3 pr-3 align-middle text-[13px] leading-snug ${
                        isSelected
                          ? 'font-medium text-[#171717]'
                          : 'text-[#6F6F6A] group-hover:text-[#171717]'
                      }`}
                    >
                      {book.title}
                    </td>
                    <td className="py-3 px-2 sm:px-3 align-middle text-[13px] leading-snug text-[#73736E]">
                      {book.author}
                    </td>
                    <td className="py-3 pl-2 sm:pl-3 align-middle text-[13px] leading-snug text-[#73736E]">
                      {book.genre}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
