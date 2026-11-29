import { useEffect, useMemo, useState } from 'react';
import { BooksTable } from './components/BooksTable';
import { MobileBottomBar } from './components/MobileBottomBar';
import { MobileFilterSheet } from './components/MobileFilterSheet';
import { Sidebar } from './components/Sidebar';
import { SmartBookshelf } from './components/SmartBookshelf';
import {
  analyzeBookLocally,
  INITIAL_BOOKS,
} from './data/books';
import { analyzeBookViaWebhook } from './services/analyzeWebhook';
import {
  AnalyzedBookDraft,
  Book,
  BookRecommendation,
  ShelfListType,
} from './types/book';

const STORAGE_KEY = 'bookflow.books.v1';

/** Loads the saved catalog, falling back to the initial books. */
function loadBooks(): Book[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return INITIAL_BOOKS;
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Book[]) : INITIAL_BOOKS;
  } catch {
    return INITIAL_BOOKS;
  }
}

export default function App() {
  const [books, setBooks] = useState<Book[]>(loadBooks);

  // Persist the catalog on every change (add, move, delete).
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch (error) {
      console.error('Could not save books to localStorage:', error);
    }
  }, [books]);
  const [activeShelf, setActiveShelf] = useState<ShelfListType>('wishlist');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Smart Bookshelf state: starts empty, filled in by the user
  const [titleInput, setTitleInput] = useState('');
  const [authorInput, setAuthorInput] = useState('');
  const [reviewInput, setReviewInput] = useState('');
  const [draft, setDraft] = useState<AnalyzedBookDraft | null>(null);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Mobile navigation state
  const [mobileView, setMobileView] = useState<'list' | 'bookshelf'>('list');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const wishlistCount = useMemo(
    () => books.filter((b) => b.shelf === 'wishlist').length,
    [books]
  );

  const readCount = useMemo(
    () => books.filter((b) => b.shelf === 'read').length,
    [books]
  );

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      if (book.shelf !== activeShelf) return false;
      if (selectedGenre && book.genreCategory !== selectedGenre) return false;
      if (
        selectedTag &&
        !book.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const matchesQuery =
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.genre.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [books, activeShelf, selectedGenre, selectedTag, searchQuery]);

  const matchingCatalogBook = useMemo(() => {
    if (!draft) return null;
    const normalizedTitle = draft.title.trim().toLowerCase();
    const normalizedAuthor = draft.author.trim().toLowerCase();
    return (
      books.find(
        (b) =>
          b.title.toLowerCase() === normalizedTitle &&
          b.author.toLowerCase() === normalizedAuthor
      ) ?? null
    );
  }, [books, draft]);

  const showTemporaryStatus = (message: string) => {
    setStatusBanner(message);
    window.setTimeout(() => {
      setStatusBanner((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleSelectShelf = (shelf: ShelfListType) => {
    setActiveShelf(shelf);
    setSelectedBookId(null);
  };

  const handleOpenNewBookshelf = () => {
    setTitleInput('');
    setAuthorInput('');
    setReviewInput('');
    setDraft(null);
    setSelectedBookId(null);
    setStatusBanner(null);
    setMobileView('bookshelf');
  };

  const handleClearFilters = () => {
    setSelectedGenre(null);
    setSelectedTag(null);
    setSearchQuery('');
  };

  const handleSelectBook = (book: Book) => {
    setSelectedBookId(book.id);
    setTitleInput(book.title);
    setAuthorInput(book.author);
    setReviewInput(book.userReview ?? '');
    setStatusBanner(null);
    setDraft({
      title: book.title,
      author: book.author,
      genre: book.genre,
      genreCategory: book.genreCategory,
      publishedYear: book.publishedYear ?? 2020,
      aiSummary: book.aiSummary,
      userReview: book.userReview,
      tags: [
        book.tags[0] || 'Literature',
        book.tags[1] || 'Catalog',
        book.tags[2] || 'Reading',
      ],
      recommendations: book.recommendations.slice(0, 3),
      coverUrl: book.coverUrl,
      coverTone: book.coverTone,
      isbn: book.isbn,
    });
    setMobileView('bookshelf');
  };

  const runAnalysis = async (
    title: string,
    author: string,
    review?: string
  ) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    const trimmedAuthor = author.trim();
    const trimmedReview = review?.trim() || undefined;

    setIsAnalyzing(true);
    setStatusBanner(null);

    // Local analysis is the base; webhook fields override it.
    const localResult = analyzeBookLocally(
      trimmedTitle,
      trimmedAuthor,
      books,
      trimmedReview
    );

    try {
      const result = await analyzeBookViaWebhook(
        {
          title: trimmedTitle,
          author: trimmedAuthor,
          review: trimmedReview,
          language: 'it',
        },
        localResult,
        AbortSignal.timeout(30000)
      );
      setDraft(result);
    } catch (error) {
      console.error('Analyze webhook failed:', error);
      // No fake recommendations: they must come from n8n.
      setDraft({ ...localResult, recommendations: [] });
      showTemporaryStatus(
        'Analysis service unavailable, showing a local analysis.'
      );
    } finally {
      setSelectedBookId(null);
      setIsAnalyzing(false);
    }
  };

  const handleAnalyze = () => {
    runAnalysis(titleInput, authorInput, reviewInput);
  };

  const handleAddBook = (targetShelf: ShelfListType) => {
    if (!draft) return;
    const cleanTitle = draft.title.trim();
    const cleanAuthor = draft.author.trim();

    const duplicate = books.find(
      (b) =>
        b.title.trim().toLowerCase() === cleanTitle.toLowerCase() &&
        b.author.trim().toLowerCase() === cleanAuthor.toLowerCase()
    );

    if (duplicate) {
      showTemporaryStatus(
        `"${duplicate.title}" is already in your ${
          duplicate.shelf === 'wishlist' ? 'Wishlist' : 'Read'
        } list.`
      );
      return;
    }

    const newBook: Book = {
      id: `book-${Date.now()}`,
      title: cleanTitle,
      author: cleanAuthor,
      genre: draft.genre,
      genreCategory: draft.genreCategory,
      publishedYear: draft.publishedYear,
      aiSummary: draft.aiSummary,
      userReview: reviewInput.trim() || draft.userReview,
      tags: draft.tags,
      recommendations: draft.recommendations,
      coverUrl: draft.coverUrl,
      coverTone: draft.coverTone,
      isbn: draft.isbn,
      shelf: targetShelf,
      status: 'processed',
      createdAt: new Date().toISOString(),
    };

    setBooks((prev) => [...prev, newBook]);
    setActiveShelf(targetShelf);
    setSelectedBookId(newBook.id);
    setSelectedGenre(null);
    setSelectedTag(null);
    showTemporaryStatus(
      `Added "${newBook.title}" to ${targetShelf === 'wishlist' ? 'Wishlist' : 'Read'}.`
    );
  };

  const handleMoveShelf = (bookId: string, targetShelf: ShelfListType) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, shelf: targetShelf } : b))
    );
    setActiveShelf(targetShelf);
    showTemporaryStatus(
      `Moved to ${targetShelf === 'wishlist' ? 'Wishlist' : 'Read'}.`
    );
  };

  const handleDeleteBook = (bookId: string) => {
    const target = books.find((b) => b.id === bookId);
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    if (selectedBookId === bookId) {
      setSelectedBookId(null);
    }
    if (target) {
      showTemporaryStatus(`Removed "${target.title}" from catalog.`);
    }
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? null : tag));
    setMobileView('list');
  };

  const handleSelectRecommendation = (rec: BookRecommendation) => {
    setTitleInput(rec.title);
    setAuthorInput(rec.author);
    setReviewInput('');
    runAnalysis(rec.title, rec.author);
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F3F1] text-[#171717]">
      {/* Desktop 3-Column Workspace */}
      <div className="hidden lg:flex min-h-screen w-full items-stretch lg:pl-[256px]">
        <Sidebar
          activeShelf={activeShelf}
          onSelectShelf={handleSelectShelf}
          wishlistCount={wishlistCount}
          readCount={readCount}
          selectedGenre={selectedGenre}
          onSelectGenre={(genre) => {
            setSelectedGenre(genre);
            setSelectedTag(null);
          }}
        />

        <main className="flex flex-1 min-w-0 bg-[#F3F3F1]">
          <BooksTable
            books={filteredBooks}
            activeShelf={activeShelf}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedGenre={selectedGenre}
            selectedTag={selectedTag}
            onClearFilters={handleClearFilters}
            selectedBookId={selectedBookId}
            onSelectBook={handleSelectBook}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          />
        </main>

        <SmartBookshelf
          titleInput={titleInput}
          authorInput={authorInput}
          reviewInput={reviewInput}
          onTitleInputChange={setTitleInput}
          onAuthorInputChange={setAuthorInput}
          onReviewInputChange={setReviewInput}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          draft={draft}
          matchingCatalogBook={matchingCatalogBook}
          onAddBook={handleAddBook}
          onMoveShelf={handleMoveShelf}
          onDeleteBook={handleDeleteBook}
          onSelectTag={handleSelectTag}
          selectedTag={selectedTag}
          onSelectRecommendation={handleSelectRecommendation}
          statusBanner={statusBanner}
        />
      </div>

      {/* Mobile Two-Screen Responsive Layout */}
      <div className="lg:hidden min-h-screen w-full">
        {mobileView === 'list' ? (
          <div className="min-h-screen bg-[#F3F3F1]">
            <BooksTable
              books={filteredBooks}
              activeShelf={activeShelf}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedGenre={selectedGenre}
              selectedTag={selectedTag}
              onClearFilters={handleClearFilters}
              selectedBookId={selectedBookId}
              onSelectBook={handleSelectBook}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            <MobileBottomBar
              activeShelf={activeShelf}
              onSelectShelf={handleSelectShelf}
              onOpenBookshelf={handleOpenNewBookshelf}
            />

            <MobileFilterSheet
              open={mobileFiltersOpen}
              onClose={() => setMobileFiltersOpen(false)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedGenre={selectedGenre}
              onSelectGenre={(genre) => {
                setSelectedGenre(genre);
                setSelectedTag(null);
              }}
              onClearAll={handleClearFilters}
            />
          </div>
        ) : (
          <div className="min-h-screen bg-[#D8D8D1]">
            <SmartBookshelf
              titleInput={titleInput}
              authorInput={authorInput}
              reviewInput={reviewInput}
              onTitleInputChange={setTitleInput}
              onAuthorInputChange={setAuthorInput}
              onReviewInputChange={setReviewInput}
              onAnalyze={handleAnalyze}
              isAnalyzing={isAnalyzing}
              draft={draft}
              matchingCatalogBook={matchingCatalogBook}
              onAddBook={handleAddBook}
              onMoveShelf={handleMoveShelf}
              onDeleteBook={handleDeleteBook}
              onSelectTag={handleSelectTag}
              selectedTag={selectedTag}
              onSelectRecommendation={handleSelectRecommendation}
              statusBanner={statusBanner}
              onBackMobile={() => setMobileView('list')}
            />
          </div>
        )}
      </div>
    </div>
  );
}
