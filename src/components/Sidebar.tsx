import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Heart } from 'lucide-react';
import { SIDEBAR_GENRES } from '../data/books';
import { ShelfListType } from '../types/book';

interface SidebarProps {
  activeShelf: ShelfListType;
  onSelectShelf: (shelf: ShelfListType) => void;
  wishlistCount: number;
  readCount: number;
  selectedGenre: string | null;
  onSelectGenre: (genre: string | null) => void;
}

export function Sidebar({
  activeShelf,
  onSelectShelf,
  wishlistCount,
  readCount,
  selectedGenre,
  onSelectGenre,
}: SidebarProps) {
  const [genresExpanded, setGenresExpanded] = useState(true);

  return (
    <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 w-[256px] shrink-0 flex-col bg-[#DCDCD6] px-4 py-6 select-none">
      {/* Brand Lockup */}
      <div className="flex items-center gap-3 px-1.5 pb-7">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F3F3F1] shadow-sm">
          <BookOpen className="h-5 w-5 stroke-[1.8]" />
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-bold leading-tight tracking-tight text-[#171717]">
            BookFlow
          </p>
          <p className="mt-0.5 text-[11.5px] leading-snug text-[#6E6E68]">
            Add a book, get instant insights
          </p>
        </div>
      </div>

      {/* Primary Shelf Switcher */}
      <nav aria-label="Shelves" className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => onSelectShelf('wishlist')}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
            activeShelf === 'wishlist'
              ? 'bg-[#EBEBE6] font-semibold text-[#171717]'
              : 'font-medium text-[#5A5A55] hover:bg-[#E4E4DE]/60 hover:text-[#171717]'
          }`}
        >
          <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <Heart
              className={`h-4 w-4 ${
                activeShelf === 'wishlist'
                  ? 'stroke-[2] text-[#171717]'
                  : 'stroke-[1.75] text-[#6E6E68]'
              }`}
            />
            <span>Wishlist</span>
          </span>
          <span className="tabular-nums text-[13px] font-semibold text-[#5A5A55]">
            {wishlistCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectShelf('read')}
          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
            activeShelf === 'read'
              ? 'bg-[#EBEBE6] font-semibold text-[#171717]'
              : 'font-medium text-[#5A5A55] hover:bg-[#E4E4DE]/60 hover:text-[#171717]'
          }`}
        >
          <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <BookOpen
              className={`h-4 w-4 ${
                activeShelf === 'read'
                  ? 'stroke-[2] text-[#171717]'
                  : 'stroke-[1.75] text-[#6E6E68]'
              }`}
            />
            <span>Read</span>
          </span>
          <span className="tabular-nums text-[13px] font-medium text-[#6E6E68]">
            {readCount}
          </span>
        </button>
      </nav>

      {/* Genres Filter Section */}
      <div className="mt-7 flex flex-1 flex-col min-h-0">
        <div className="flex items-center justify-between px-1.5 pb-2">
          <button
            type="button"
            onClick={() => setGenresExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between text-left text-[14px] font-medium text-[#2E2E2C] hover:text-[#171717] transition-colors cursor-pointer"
          >
            <span>Genres</span>
            {genresExpanded ? (
              <ChevronDown className="h-4 w-4 text-[#3A3A38]" />
            ) : (
              <ChevronUp className="h-4 w-4 text-[#3A3A38]" />
            )}
          </button>
        </div>

        {selectedGenre && (
          <div className="px-1.5 pb-1.5">
            <button
              type="button"
              onClick={() => onSelectGenre(null)}
              className="text-[11.5px] font-medium text-[#6B21A8] hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

        {genresExpanded && (
          <ul className="flex-1 overflow-y-auto space-y-0.5 pr-1">
            {SIDEBAR_GENRES.map((genre) => {
              const isSelected = selectedGenre === genre;
              return (
                <li key={genre}>
                  <button
                    type="button"
                    onClick={() => onSelectGenre(isSelected ? null : genre)}
                    className={`flex w-full items-start gap-2 rounded-lg px-2 py-1 text-left text-[12.5px] leading-snug transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBEBE6] font-semibold text-[#171717]'
                        : 'text-[#3F3F3C] hover:bg-[#E4E4DE]/55 hover:text-[#171717]'
                    }`}
                  >
                    <span aria-hidden="true" className="text-[#5E5E59]">
                      ·
                    </span>
                    <span className="truncate">{genre}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
