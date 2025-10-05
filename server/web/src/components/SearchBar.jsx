import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, padding: 12 }}>
      <input
        type="text"
        placeholder="Rechercher des vidéos"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ flex: 1, padding: 10, fontSize: 16 }}
      />
      <button type="submit" style={{ padding: '10px 16px' }}>Rechercher</button>
    </form>
  );
}
