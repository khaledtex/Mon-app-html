import { useEffect, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import VideoList from './components/VideoList';

function App() {
  const [videos, setVideos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadTrending() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/trending');
      const data = await res.json();
      setVideos(data.items || []);
    } catch (e) {
      setError('Erreur lors du chargement des tendances');
    } finally {
      setLoading(false);
    }
  }

  async function onSearch(query) {
    if (!query) {
      await loadTrending();
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setVideos(data.items || []);
    } catch (e) {
      setError('Erreur lors de la recherche');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTrending();
  }, []);

  return (
    <div>
      <header style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 10, borderBottom: '1px solid #eee' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <h1 style={{ margin: 0, padding: 12 }}>YouTube Clone</h1>
          <SearchBar onSearch={onSearch} />
        </div>
      </header>

      <main style={{ maxWidth: 960, margin: '12px auto', display: 'grid', gridTemplateColumns: selected ? '2fr 1fr' : '1fr', gap: 16 }}>
        <section>
          {loading && <div style={{ padding: 16 }}>Chargement…</div>}
          {error && <div style={{ padding: 16, color: 'red' }}>{error}</div>}
          {!loading && !error && (
            <VideoList videos={videos} onSelect={setSelected} />
          )}
        </section>
        {selected && (
          <aside>
            <div style={{ position: 'sticky', top: 80 }}>
              <div style={{ aspectRatio: '16 / 9', width: '100%', background: '#000' }}>
                <iframe
                  width="100%"
                  height="315"
                  src={`https://www.youtube.com/embed/${selected.videoId}`}
                  title={selected.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <h2 style={{ marginTop: 12 }}>{selected.title}</h2>
              <div style={{ color: '#666' }}>{selected.channelTitle}</div>
              <p style={{ whiteSpace: 'pre-wrap' }}>{selected.description}</p>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}

export default App;
