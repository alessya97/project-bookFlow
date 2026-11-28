import { AnalyzedBookDraft, BookRecommendation } from '../types/book';

/**
 * n8n webhook called by the "Analyze" button.
 * In dev the request goes through the Vite proxy (/n8n -> http://localhost:5678)
 * to avoid CORS. Configure it in .env with VITE_ANALYZE_WEBHOOK_URL.
 */
const ANALYZE_WEBHOOK_URL =
  import.meta.env?.VITE_ANALYZE_WEBHOOK_URL ??
  '/n8n/webhook-test/3c5ecfbb-1061-4a0c-bc07-042b93585dfd';

export interface AnalyzeRequest {
  title: string;
  author: string;
  review?: string;
  /** Language the summary and recommendation reasons must be written in. */
  language: string;
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const str = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() ? v.trim() : undefined;

/** n8n often wraps the payload: [{...}], { json: {...} }, { output: {...} }, { data: {...} } */
function unwrap(raw: unknown): Record<string, unknown> | null {
  let value: unknown = raw;
  for (let i = 0; i < 4; i++) {
    if (Array.isArray(value)) {
      value = value[0];
      continue;
    }
    if (typeof value === 'string') {
      try {
        value = JSON.parse(value);
        continue;
      } catch {
        return null;
      }
    }
    if (isObject(value)) {
      const inner = value.json ?? value.output ?? value.data ?? value.body;
      if (
        inner !== undefined &&
        !('title' in value) &&
        !('aiSummary' in value) &&
        !('ai_summary' in value)
      ) {
        value = inner;
        continue;
      }
      return value;
    }
    return null;
  }
  return isObject(value) ? value : null;
}

const REC_LIST_KEYS = [
  'ai_recommendations',
  'aiRecommendations',
  'recommendations',
  'recommendation',
  'raccomandazioni',
  'consigli',
  'suggestions',
  'suggerimenti',
  'similar_books',
  'similarBooks',
];
const REC_TITLE_KEYS = [
  'title',
  'titolo',
  'book_title',
  'bookTitle',
  'book',
  'libro',
  'name',
  'nome',
];
const REC_AUTHOR_KEYS = [
  'author',
  'autore',
  'author_name',
  'authorName',
  'writer',
  'scrittore',
];
const REC_REASON_KEYS = [
  'reason',
  'motivo',
  'motivazione',
  'reasoning',
  'why',
  'perche',
  'perché',
  'explanation',
  'description',
  'descrizione',
];

const pick = (obj: Record<string, unknown>, keys: string[]) => {
  for (const k of keys) {
    const v = str(obj[k]);
    if (v) return v;
  }
  return undefined;
};

/** Parses a JSON string, returns the value unchanged otherwise. */
const maybeJson = (v: unknown): unknown => {
  if (typeof v !== 'string') return v;
  const t = v.trim().replace(/^```(?:json)?\s*|\s*```$/g, '');
  if (!t.startsWith('[') && !t.startsWith('{')) return v;
  try {
    return JSON.parse(t);
  } catch {
    return v;
  }
};

/** Looks for the recommendations list at the top level, then in nested objects. */
function findRecommendationList(
  data: unknown,
  depth = 0
): unknown[] | undefined {
  const value = maybeJson(data);
  if (depth > 5 || value === null || typeof value !== 'object')
    return undefined;
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = findRecommendationList(item, depth + 1);
      if (found) return found;
    }
    return undefined;
  }
  for (const key of REC_LIST_KEYS) {
    const list = maybeJson(value[key as keyof typeof value]);
    if (Array.isArray(list)) return list;
    if (isObject(list)) return Object.values(list); // { "1": {...}, "2": {...} }
  }
  for (const nested of Object.values(value)) {
    const found = findRecommendationList(nested, depth + 1);
    if (found) return found;
  }
  return undefined;
}

function parseRecommendation(item: unknown): BookRecommendation | null {
  const value = maybeJson(item);
  if (typeof value === 'string') {
    const title = str(value);
    return title ? { title, author: '', reason: '' } : null;
  }
  if (!isObject(value)) return null;
  // { book: { title, author }, reason }
  const inner = isObject(value.book) ? value.book : value;
  const title = pick(inner, REC_TITLE_KEYS);
  if (!title) return null;
  return {
    title,
    author: pick(inner, REC_AUTHOR_KEYS) ?? pick(value, REC_AUTHOR_KEYS) ?? '',
    reason: pick(value, REC_REASON_KEYS) ?? pick(inner, REC_REASON_KEYS) ?? '',
  };
}

/** Returns up to 3 recommendations from the webhook, or undefined if none. */
function parseRecommendations(data: unknown): BookRecommendation[] | undefined {
  const list = findRecommendationList(data);
  if (!list) return undefined;
  const recs = list
    .map(parseRecommendation)
    .filter((r): r is BookRecommendation => r !== null)
    .slice(0, 3);
  return recs.length > 0 ? recs : undefined;
}

function parseTags(v: unknown): AnalyzedBookDraft['tags'] | undefined {
  if (!Array.isArray(v)) return undefined;
  const tags = v.map(str).filter((t): t is string => !!t);
  if (tags.length < 3) return undefined;
  return [tags[0], tags[1], tags[2]];
}

/**
 * Sends title/author/review to the webhook and merges whatever fields the
 * response provides on top of `fallback` (the local analysis).
 */
export async function analyzeBookViaWebhook(
  request: AnalyzeRequest,
  fallback: AnalyzedBookDraft,
  signal?: AbortSignal
): Promise<AnalyzedBookDraft> {
  const response = await fetch(ANALYZE_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Webhook responded with ${response.status}`);
  }

  const text = await response.text();
  let raw: unknown = text;
  try {
    raw = JSON.parse(text);
  } catch {
    // plain-text response: treated as the summary below
  }

  if (import.meta.env?.DEV) {
    console.debug('[Analyze] raw webhook response:', raw);
  }

  const data = unwrap(raw);
  if (!data) {
    const summary = str(text);
    return summary ? { ...fallback, aiSummary: summary } : fallback;
  }

  const year = Number(data.publishedYear ?? data.published_year ?? data.year);

  return {
    ...fallback,
    title: str(data.title) ?? fallback.title,
    author: str(data.author) ?? fallback.author,
    genre: str(data.genre) ?? fallback.genre,
    genreCategory:
      str(data.genreCategory) ??
      str(data.genre_category) ??
      fallback.genreCategory,
    publishedYear:
      Number.isFinite(year) && year !== 0 ? year : fallback.publishedYear,
    aiSummary:
      str(data.aiSummary) ??
      str(data.ai_summary) ??
      str(data.summary) ??
      str(data.plot) ??
      fallback.aiSummary,
    tags: parseTags(data.tags) ?? fallback.tags,
    recommendations: parseRecommendations(raw) ?? fallback.recommendations,
    coverUrl: str(data.coverUrl) ?? str(data.cover_url) ?? fallback.coverUrl,
    isbn: str(data.isbn) ?? fallback.isbn,
  };
}
