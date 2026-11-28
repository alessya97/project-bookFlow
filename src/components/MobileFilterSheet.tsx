import { Search, X } from 'lucide-react';
import { SIDEBAR_GENRES } from '../data/books';

interface MobileFilterSheetProps {
  open: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string | null;
  onSelectGenre: (genre: string | null) => void;
  onClearAll: () => void;
}

export function MobileFilterSheet({
  open,
  onClose,
  searchQuery,
  onSearchChange,
  selectedGenre,
  onSelectGenre,
  onClearAll,
}: MobileFilterSheetProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search and filter genres"
      className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[82vh] flex flex-col rounded-t-3xl bg-[#F3F3F1] px-5 pt-3 pb-6 shadow-xl"
      >
        {/* Drag handle */}
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#C8C8C1]" />

        <div className="flex items-center justify-between pb-3">
          <h3 className="text-[16px] font-semibold text-[#171717]">
            Search &amp; Genres
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filter sheet"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#5A5A55] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Search */}
        <div className="relative flex items-center pb-4">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8C8C86]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, author, or genre"
            className="w-full rounded-full border border-[#D4D4CE] bg-white/70 py-2.5 pl-10 pr-9 text-[14px] text-[#171717] placeholder:text-[#8C8C85] focus:border-[#9E9E96] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-[#73736E]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between pb-2">
          <span className="text-[12.5px] font-semibold uppercase tracking-wide text-[#5A5A55]">
            Genres
          </span>
          {(selectedGenre || searchQuery) && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[12.5px] font-medium text-[#6B21A8] cursor-pointer"
            >
              Reset all
            </button>
          )}
        </div>

        <ul className="flex-1 overflow-y-auto space-y-1 pr-1">
          {SIDEBAR_GENRES.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <li key={genre}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectGenre(active ? null : genre);
                    onClose();
                  }}
                  className={`flex w-full min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-left text-[14px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D8D8D1] font-semibold text-[#171717]'
                      : 'text-[#3F3F3C] hover:bg-[#E7E7E2]'
                  }`}
                >
                  <span>· {genre}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
