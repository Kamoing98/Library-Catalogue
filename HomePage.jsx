import { useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';
import GenreFilter from '../components/GenreFilter.jsx';

export default function HomePage() {
  // Shared filter state lives here so the controls and the grid stay in sync.
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');

  const hasFilters = Boolean(genreId || search);

  return (
    <>
      <h1>Browse the collection</h1>

      <div className="controls">
        <SearchBar onSearch={setSearch} />
        <GenreFilter value={genreId} onChange={setGenreId} />
        <label className="field">
          <span>Sort by</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Default</option>
            <option value="title">Title (A–Z)</option>
            <option value="author">Author (A–Z)</option>
          </select>
        </label>
      </div>

      <BookGrid
        genreId={genreId}
        search={search}
        sortBy={sortBy}
        onClearFilters={
          hasFilters
            ? () => {
                setGenreId('');
                setSearch('');
              }
            : undefined
        }
      />
    </>
  );
}
