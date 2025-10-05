export default function VideoCard({ video, onSelect }) {
  return (
    <div
      onClick={() => onSelect && onSelect(video)}
      style={{ cursor: 'pointer', display: 'flex', gap: 12, padding: 8, borderBottom: '1px solid #eee' }}
      role="button"
    >
      <img src={video.thumbnail} alt={video.title} width={180} height={100} style={{ objectFit: 'cover', borderRadius: 8 }} />
      <div>
        <h3 style={{ margin: '0 0 6px' }}>{video.title}</h3>
        <div style={{ color: '#666', fontSize: 14 }}>{video.channelTitle}</div>
        <div style={{ color: '#999', fontSize: 12 }}>{new Date(video.publishedAt).toLocaleDateString()}</div>
      </div>
    </div>
  );
}
