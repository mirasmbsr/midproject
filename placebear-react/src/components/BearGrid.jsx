import { useEffect, useMemo, useState } from "react";
import BearCard from "./BearCard.jsx";

/**
 * Build a list of per-card sizes to guarantee variety.
 * We jitter width/height a bit for each item so Placebear serves different photos.
 */
function buildSizes(baseW, baseH, count, seed) {
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const sizes = [];
  for (let i = 0; i < count; i++) {

    const r1 = Math.sin(seed + i * 13.37) * 10000;
    const r2 = Math.sin(seed + i * 7.11) * 10000;

    const jw = Math.floor(((r1 - Math.floor(r1)) - 0.5) * 140); // -70..+70
    const jh = Math.floor(((r2 - Math.floor(r2)) - 0.5) * 140); // -70..+70

    const w = clamp(baseW + jw, 120, 800);
    const h = clamp(baseH + jh, 120, 800);
    sizes.push({ w, h });
  }
  return sizes;
}

export default function BearGrid({ width, height, count, reloadKey }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Recompute randomized sizes whenever inputs change (or reloadKey)
  const sizes = useMemo(
    () => buildSizes(width, height, count, Date.now() + reloadKey * 1000),
    [width, height, count, reloadKey]
  );

  // Precompute items with unique URLs (cache-busted)
  const items = useMemo(
    () =>
      sizes.map((s, i) => ({
        id: `${s.w}x${s.h}-${i}-${reloadKey}`,
        width: s.w,
        height: s.h,
        url: `https://placebear.com/${s.w}/${s.h}?r=${Math.random().toString(36).slice(2)}`,
      })),
    [sizes, reloadKey]
  );

  useEffect(() => {
    // Simulate a loading phase so UI shows the state cleanly
    setLoading(true);
    setError("");
    const t = setTimeout(() => setLoading(false), 200); // tiny delay
    return () => clearTimeout(t);
  }, [items]);

  if (loading) {
    return <p className="muted">Loading gallery…</p>;
  }
  if (error) {
    return <p style={{ color: "#ff6b6b" }}>{error}</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <BearCard
          key={item.id}
          url={item.url}
          width={item.width}
          height={item.height}
          isLoading={false}
          error=""
          onRetry={() => { /* not needed now */ }}
        />
      ))}
    </div>
  );
}

