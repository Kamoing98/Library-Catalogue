import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 300 }) {
  const [value, setValue] = useState('');

  // Wait until the patron stops typing before notifying the parent.
  // The cleanup cancels the pending timer on every keystroke/unmount.
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value.trim());
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay, onSearch]);

  return (
    <label className="field field-grow">
      <span>Search</span>
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Title or author"
        autoComplete="off"
      />
    </label>
  );
}
