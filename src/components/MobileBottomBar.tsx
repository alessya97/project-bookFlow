import { BookOpen, Heart, SquarePen } from 'lucide-react';
import { ShelfListType } from '../types/book';

interface MobileBottomBarProps {
  activeShelf: ShelfListType;
  onSelectShelf: (shelf: ShelfListType) => void;
  onOpenBookshelf: () => void;
}

export function MobileBottomBar({
  activeShelf,
  onSelectShelf,
  onOpenBookshelf,
}: MobileBottomBarProps) {
  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between gap-3 pointer-events-none">
      {/* Left Floating Navigation Pill */}
      <nav
        aria-label="Mobile shelves"
        className="pointer-events-auto flex flex-1 items-center justify-around rounded-full bg-[#F8F8F6]/90 px-4 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => onSelectShelf('wishlist')}
          className={`flex min-h-[44px] min-w-[76px] flex-col items-center justify-center rounded-full px-3 py-1 transition-colors cursor-pointer ${
            activeShelf === 'wishlist'
              ? 'text-[#171717]'
              : 'text-[#73736E] hover:text-[#171717]'
          }`}
        >
          <Heart
            className={`h-5 w-5 ${
              activeShelf === 'wishlist'
                ? 'fill-[#686864] stroke-[#686864]'
                : 'stroke-[1.8]'
            }`}
          />
          <span
            className={`mt-0.5 text-[11px] leading-none whitespace-nowrap ${
              activeShelf === 'wishlist' ? 'font-medium text-[#5A5A56]' : 'font-normal'
            }`}
          >
            wish list
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectShelf('read')}
          className={`flex min-h-[44px] min-w-[76px] flex-col items-center justify-center rounded-full px-3 py-1 transition-colors cursor-pointer ${
            activeShelf === 'read'
              ? 'text-[#171717]'
              : 'text-[#73736E] hover:text-[#171717]'
          }`}
        >
          <BookOpen
            className={`h-5 w-5 ${
              activeShelf === 'read' ? 'stroke-[2.2] text-[#171717]' : 'stroke-[1.8]'
            }`}
          />
          <span
            className={`mt-0.5 text-[11px] leading-none whitespace-nowrap ${
              activeShelf === 'read' ? 'font-semibold text-[#171717]' : 'font-normal'
            }`}
          >
            read
          </span>
        </button>
      </nav>

      {/* Right Floating Smart Bookshelf Compose Button */}
      <button
        type="button"
        onClick={onOpenBookshelf}
        aria-label="Open Your smart bookshelf"
        className="pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#D8D8D1]/95 text-[#171717] shadow-[0_6px_24px_rgba(0,0,0,0.1)] ring-1 ring-black/5 backdrop-blur-md active:scale-95 transition-transform cursor-pointer"
      >
        <SquarePen className="h-5 w-5 stroke-[1.9]" />
      </button>
    </div>
  );
}
