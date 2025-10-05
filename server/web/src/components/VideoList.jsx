import VideoCard from './VideoCard';

export default function VideoList({ videos, onSelect }) {
  if (!videos || videos.length === 0) {
    return <div style={{ padding: 16 }}>Aucune vidéo</div>;
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', maxWidth: 960, margin: '0 auto' }}>
      {videos.map((v) => (
        <VideoCard key={v.videoId} video={v} onSelect={onSelect} />)
      )}
    </div>
  );
}
