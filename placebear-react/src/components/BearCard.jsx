export default function BearCard({ url, width, height, isLoading, error, onRetry }) {
return (
<div className="card">
<div className="muted" style={{ marginBottom: 8 }}>{width}×{height}</div>
<div style={{ position: "relative" }}>
{isLoading && <div className="muted">Loading…</div>}
{!isLoading && error && (
<div>
<div style={{ color: "#ff6b6b", marginBottom: 8 }}>Failed to load image.</div>
<button onClick={onRetry}>Retry</button>
</div>
)}
{!isLoading && !error && (
<img src={url} alt="Bear from placebear" loading="lazy" />
)}
</div>
</div>
);
}