import { Link } from 'react-router-dom';
import { coverStyle, genreName } from '../lib/cover.js';

export default function BookCard({ book }) {
  const genre = genreName(book);

  return (
    <Link to={`/books/${book.id}`} className="card">
      <div className="cover" style={coverStyle(book.title)} aria-hidden="true">
        <span>{book.title}</span>
      </div>
      <div className="card-body">
        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        {genre && <span className="tag">{genre}</span>}
      </div>
    </Link>
  );
}
