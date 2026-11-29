import { useEffect, useMemo, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function SkeletonCard() {
  return (
    <div className="card skeleton" aria-hidden="true">
      <div className="cover" />
      <div className="card-body">
        <div className="line" />
        <div className="line short" />
      </div>
    </div>
  );
}

export default function BookGrid({ genreId, search, sortBy, onClearFilters }) {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | error | success
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (genreId) params.set('genreId', genreId);
    if (search) params.set('search', search);

    setStatus('loading');
    fetch(`${API_URL}/books?${params.toString()}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`The server responded with ${res.status}.`);
        return res.json();
      })
      .then((data) => {
        setBooks(Array.isArray(data) ? data : data.data ?? data.books ?? []);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name === 'AbortError') return; // a newer request replaced this one
        setError(err.message || 'Something went wrong.');
        setStatus('error');
      });

    // Cancelling stale requests prevents slow responses overwriting newer results.
    return () => controller.abort();
  }, [genreId, search, attempt]);

  const sorted = useMemo(() => {
    if (!sortBy) return books;
    return [...books].sort((a, b) =>
      String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? ''), undefined, {
        sensitivity: 'base',
      })
    );
  }, [books, sortBy]);

  if (status === 'loading') {
    return (
      <div className="grid" role="status" aria-label="Loading books">
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="state" role="alert">
        <h2>Couldn’t load the catalog</h2>
        <p className="muted">{error} Check your connection and try again.</p>
        <button className="btn" onClick={() => setAttempt((n) => n + 1)}>
          Try again
        </button>
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="state">
        <h2>No books found</h2>
        <p className="muted">
          {onClearFilters
            ? 'Nothing matches your search and genre. Try a different title or author.'
            : 'There are no books in the catalog yet.'}
        </p>
        {onClearFilters && (
          <button className="btn" onClick={onClearFilters}>
            Clear search and genre
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <p className="muted count" aria-live="polite">
        {sorted.length} {sorted.length === 1 ? 'book' : 'books'}
      </p>
      <div className="grid">
        {sorted.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}
