import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Loader2, Trash2 } from 'lucide-react';
import {
  AnalyzedBookDraft,
  Book,
  BookRecommendation,
  ShelfListType,
} from '../types/book';
import { BookCover } from './BookCover';

interface SmartBookshelfProps {
  titleInput: string;
  authorInput: string;
  reviewInput: string;
  onTitleInputChange: (value: string) => void;
  onAuthorInputChange: (value: string) => void;
  onReviewInputChange: (value: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  draft: AnalyzedBookDraft | null;
  matchingCatalogBook: Book | null;
  onAddBook: (shelf: ShelfListType) => void;
  onMoveShelf: (bookId: string, targetShelf: ShelfListType) => void;
  onDeleteBook: (bookId: string) => void;
  onSelectTag: (tag: string) => void;
  selectedTag: string | null;
  onSelectRecommendation: (rec: BookRecommendation) => void;
  statusBanner: string | null;
  onBackMobile?: () => void;
}

export function SmartBookshelf({
  titleInput,
  authorInput,
  reviewInput,
  onTitleInputChange,
  onAuthorInputChange,
  onReviewInputChange,
  onAnalyze,
  isAnalyzing,
  draft,
  matchingCatalogBook,
  onAddBook,
  onMoveShelf,
  onDeleteBook,
  onSelectTag,
  selectedTag,
  onSelectRecommendation,
  statusBanner,
  onBackMobile,
}: SmartBookshelfProps) {
  const [showReviewInput, setShowReviewInput] = useState(false);

  useEffect(() => {
    if (reviewInput.trim().length > 0) {
      setShowReviewInput(true);
    }
  }, [reviewInput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  return (
    <aside
      aria-label="Your smart bookshelf"
      className="flex w-full lg:w-[388px] xl:w-[408px] shrink-0 flex-col bg-[#D8D8D1] px-4 py-5 sm:px-5 lg:rounded-[24px] lg:my-4 lg:mr-4 lg:py-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3.5">
        {onBackMobile && (
          <button
            type="button"
            onClick={onBackMobile}
            aria-label="Back to book list"
            className="flex lg:hidden h-10 w-10 -ml-2 items-center justify-center rounded-full text-[#171717] hover:bg-black/5 active:scale-95 transition-all cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <h2 className="text-[18px] font-semibold tracking-tight text-[#171717]">
          Your smart bookshelf
        </h2>
      </div>

      {/* Analyzer Form */}
      <form onSubmit={handleSubmit}>
        <div className="border-t border-dashed border-[#6E6E68]/75 py-3 flex items-center gap-3">
          <label
            htmlFor="bookshelf-title"
            className="w-[68px] shrink-0 text-[12px] font-semibold uppercase tracking-wide text-[#171717]"
          >
            Title
          </label>
          <input
            id="bookshelf-title"
            type="text"
            required
            value={titleInput}
            onChange={(e) => onTitleInputChange(e.target.value)}
            placeholder="Enter book title"
            className="w-full rounded-xl bg-[#EDEDEA] px-3.5 py-2.5 text-[13.5px] text-[#171717] placeholder:text-[#8C8C85] focus:outline-none focus:ring-2 focus:ring-[#171717]/20"
          />
        </div>

        <div className="border-t border-dashed border-[#6E6E68]/75 py-3 flex items-center gap-3">
          <label
            htmlFor="bookshelf-author"
            className="w-[68px] shrink-0 text-[12px] font-semibold uppercase tracking-wide text-[#171717]"
          >
            Author
          </label>
          <input
            id="bookshelf-author"
            type="text"
            value={authorInput}
            onChange={(e) => onAuthorInputChange(e.target.value)}
            placeholder="Enter author name"
            className="w-full rounded-xl bg-[#EDEDEA] px-3.5 py-2.5 text-[13.5px] text-[#171717] placeholder:text-[#8C8C85] focus:outline-none focus:ring-2 focus:ring-[#171717]/20"
          />
        </div>

        <div className="border-t border-dashed border-[#6E6E68]/75 pt-2 pb-1">
          {!showReviewInput ? (
            <button
              type="button"
              onClick={() => setShowReviewInput(true)}
              className="text-[11.5px] font-medium text-[#5A5A55] hover:text-[#171717] transition-colors cursor-pointer"
            >
              + Add personal review (optional)
            </button>
          ) : (
            <div className="py-1.5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="bookshelf-review"
                  className="text-[11px] font-semibold uppercase tracking-wide text-[#3A3A37]"
                >
                  Personal note
                </label>
                <button
                  type="button"
                  onClick={() => {
                    onReviewInputChange('');
                    setShowReviewInput(false);
                  }}
                  className="text-[11px] text-[#6E6E68] hover:text-[#171717] cursor-pointer"
                >
                  Hide
                </button>
              </div>
              <textarea
                id="bookshelf-review"
                rows={2}
                value={reviewInput}
                onChange={(e) => onReviewInputChange(e.target.value)}
                placeholder="Write a quick impression or note..."
                className="w-full resize-none rounded-xl bg-[#EDEDEA] px-3.5 py-2 text-[13px] text-[#171717] placeholder:text-[#8C8C85] focus:outline-none focus:ring-2 focus:ring-[#171717]/20"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isAnalyzing || !titleInput.trim()}
          className="mt-2.5 flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1C1C1B] py-2.5 text-[13.5px] font-medium text-white hover:bg-[#31312F] disabled:opacity-50 active:scale-[0.99] transition-all cursor-pointer"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing</span>
            </>
          ) : (
            <span>Analyze</span>
          )}
        </button>
      </form>

      {statusBanner && (
        <div
          role="status"
          className="mt-3 rounded-xl bg-[#EBEBE6] px-3.5 py-2 text-[12.5px] font-medium text-[#171717] ring-1 ring-black/5"
        >
          {statusBanner}
        </div>
      )}

      {!draft ? (
        <div className="mt-4 rounded-[20px] border border-dashed border-[#6E6E68]/60 bg-[#F2F2EF]/60 px-4 py-8 text-center">
          <p className="text-[13.5px] font-semibold text-[#171717]">
            No book analyzed yet
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[#73736E]">
            Enter a title and author, then tap Analyze to see the plot, tags and
            recommendations.
          </p>
        </div>
      ) : (
        <>
          {/* Book Analysis Card */}
          <div className="mt-4 rounded-[20px] bg-[#F2F2EF] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex gap-4">
              <BookCover
                title={draft.title}
                author={draft.author}
                coverUrl={draft.coverUrl}
                coverTone={draft.coverTone}
                className="h-[132px] w-[90px] shrink-0"
              />

              <dl className="flex-1 min-w-0 space-y-2 py-0.5 text-[12.5px]">
                <div className="grid grid-cols-[58px_1fr] gap-2 items-baseline">
                  <dt className="font-semibold text-[#171717]">Title</dt>
                  <dd className="text-[#73736E] leading-snug">{draft.title}</dd>
                </div>
                <div className="grid grid-cols-[58px_1fr] gap-2 items-baseline">
                  <dt className="font-semibold text-[#171717]">Author</dt>
                  <dd className="text-[#73736E] leading-snug">
                    {draft.author}
                  </dd>
                </div>
                <div className="grid grid-cols-[58px_1fr] gap-2 items-baseline">
                  <dt className="font-semibold text-[#171717]">Genre</dt>
                  <dd className="text-[#73736E] leading-snug">{draft.genre}</dd>
                </div>
              </dl>
            </div>

            {/* Plot */}
            <div className="mt-3.5">
              <h3 className="text-[13.5px] font-semibold text-[#171717]">
                Plot
              </h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#73736E]">
                {draft.aiSummary}
              </p>
            </div>

            {draft.userReview && (
              <div className="mt-2.5 border-t border-[#E2E2DC] pt-2">
                <h4 className="text-[12px] font-semibold text-[#171717]">
                  Personal note
                </h4>
                <p className="mt-0.5 text-[12px] leading-relaxed text-[#5E5E59]">
                  {draft.userReview}
                </p>
              </div>
            )}

            {/* Interactive Filter Tags */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              {draft.tags.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onSelectTag(tag)}
                    className={`rounded-full px-3.5 py-1 text-[11.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1C1C1B] text-white'
                        : 'bg-[#DCDCD6] text-[#3F3F3C] hover:bg-[#CECEC7]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Add / Shelf Status Actions */}
            <div className="mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-end gap-2">
              {matchingCatalogBook ? (
                <div className="flex w-full items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#3F3F3C]">
                    <Check className="h-3.5 w-3.5 text-[#171717]" />
                    <span>
                      Saved in{' '}
                      {matchingCatalogBook.shelf === 'wishlist'
                        ? 'Wishlist'
                        : 'Read'}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onMoveShelf(
                          matchingCatalogBook.id,
                          matchingCatalogBook.shelf === 'wishlist'
                            ? 'read'
                            : 'wishlist'
                        )
                      }
                      className="rounded-full bg-[#1C1C1B] px-4 py-1.5 text-[12.5px] font-medium text-white hover:bg-[#31312F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {matchingCatalogBook.shelf === 'wishlist'
                        ? 'Mark Read'
                        : 'To Wishlist'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteBook(matchingCatalogBook.id)}
                      aria-label="Remove book from catalog"
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#73736E] hover:bg-black/5 hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddBook('wishlist')}
                  className="w-full lg:w-auto min-h-[40px] rounded-full bg-[#1C1C1B] px-7 py-2 text-[13.5px] font-medium text-white hover:bg-[#31312F] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  Add
                </button>
              )}
            </div>
          </div>

          {/* Recommendations Card */}
          <div className="mt-3.5 rounded-[20px] bg-[#F2F2EF] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h3 className="text-[13.5px] font-semibold text-[#171717] pb-2">
              Recommendations
            </h3>

            {draft.recommendations.length === 0 && (
              <p className="text-[12px] leading-relaxed text-[#73736E]">
                No recommendations returned by the analysis.
              </p>
            )}

            <div className="divide-y divide-[#BFBFB8]">
              {draft.recommendations.map((rec, index) => (
                <button
                  key={`${rec.title}-${index}`}
                  type="button"
                  onClick={() => onSelectRecommendation(rec)}
                  className="group w-full py-2.5 first:pt-1 last:pb-0.5 text-left transition-colors hover:bg-black/[0.02] rounded-lg px-1 -mx-1 cursor-pointer"
                >
                  <div className="grid grid-cols-[44%_1fr] gap-2.5 items-start">
                    <div className="space-y-1 min-w-0 text-[11.5px]">
                      <div className="flex gap-1.5 items-baseline">
                        <span className="font-semibold text-[#171717] shrink-0">
                          Title
                        </span>
                        <span className="text-[#73736E] group-hover:text-[#171717] truncate transition-colors">
                          {rec.title}
                        </span>
                      </div>
                      <div className="flex gap-1.5 items-baseline">
                        <span className="font-semibold text-[#171717] shrink-0">
                          Author
                        </span>
                        <span className="text-[#73736E] truncate">
                          {rec.author}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11.5px] leading-snug text-[#73736E]">
                      <span className="font-semibold text-[#7C3AED]">
                        Reason:{' '}
                      </span>
                      {rec.reason}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
