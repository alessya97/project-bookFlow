import { useState } from 'react';

interface BookCoverProps {
  title: string;
  author: string;
  coverUrl?: string;
  coverTone?: string;
  className?: string;
}

export function BookCover({
  title,
  author,
  coverUrl,
  coverTone = '#253D47',
  className = '',
}: BookCoverProps) {
  const [imgError, setImgError] = useState(false);

  if (coverUrl && !imgError) {
    return (
      <div
        className={`relative overflow-hidden rounded-[6px] bg-[#253D47] shadow-sm ring-1 ring-black/10 ${className}`}
      >
        <img
          src={coverUrl}
          alt={`${title} book cover`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: coverTone }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-[6px] p-2.5 text-[#F4F3EF] shadow-sm ring-1 ring-black/15 ${className}`}
    >
      {/* Subtle spine crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 to-transparent"
      />
      <div className="pl-1">
        <div className="h-[1px] w-6 bg-white/35 mb-1.5" />
        <p className="text-[11px] font-semibold leading-tight tracking-tight line-clamp-3">
          {title}
        </p>
      </div>
      <div className="pl-1">
        <p className="text-[9px] uppercase tracking-wider text-white/75 truncate">
          {author}
        </p>
      </div>
    </div>
  );
}
