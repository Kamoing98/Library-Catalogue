import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { coverStyle, genreName } from '../lib/cover.js';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | error | notfound | success
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetch(`${API_URL}/books/${id}`, { signal: controller.signal })
      .then((res) => {
        if (res.status === 404) {
          setStatus('notfound');
          return null;
        }
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        setBook(data.data ?? data);
        setStatus('success');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [id, attempt]);

  const back = <Link to="/" className="back">← Back to catalog</Link>;

  if (status === 'loading') {
    return (
      <>
        {back}
        <div className="detail skeleton" role="status" aria-label="Loading book">
          <div className="cover" />
          <div className="detail-body">
            <div className="line" />
            <div className="line short" />
            <div className="line" />
            <div className="line" />
          </div>
        </div>
      </>
    );
  }

  if (status === 'notfound') {
    return (
      <>
        {back}
        <div className="state">
          <h2>Book not found</h2>
          <p className="muted">It may have been removed from the catalog.</p>
        </div>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        {back}
        <div className="state" role="alert">
          <h2>Couldn’t load this book</h2>
          <p className="muted">Check your connection and try again.</p>
          <button className="btn" onClick={() => setAttempt((n) => n + 1)}>
            Try again
          </button>
        </div>
      </>
    );
  }

  const genre = genreName(book);
  const facts = [
    ['Publisher', book.publisher],
    ['Published', book.publishedYear ?? book.year],
    ['Pages', book.pages],
    ['ISBN', book.isbn],
    ['Copies available', book.copiesAvailable ?? book.availableCopies],
  ].filter(([, v]) => v !== undefined && v !== null && v !== '');

  return (
    <>
      {back}
      <article className="detail">
        <div className="cover" style={coverStyle(book.title)} aria-hidden="true">
          <span>{book.title}</span>
        </div>
        <div className="detail-body">
          <h1>{book.title}</h1>
          <p className="author">by {book.author}</p>
          {genre && <span className="tag">{genre}</span>}
          {book.description && <p className="description">{book.description}</p>}
          {facts.length > 0 && (
            <dl className="facts">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </article>
    </>
  );
}
