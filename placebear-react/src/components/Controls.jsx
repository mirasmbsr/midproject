export default function Controls({ width, height, count, setWidth, setHeight, setCount, onLoad, onSurprise }) {
return (
<form className="controls" onSubmit={(e) => { e.preventDefault(); onLoad(); }}>
<label>
<span>Width</span>
<input type="number" min={50} max={1600} value={width} onChange={(e) => setWidth(Number(e.target.value))} />
</label>
<label>
<span>Height</span>
<input type="number" min={50} max={1600} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
</label>
<label>
<span>Count</span>
<input type="number" min={1} max={24} value={count} onChange={(e) => setCount(Number(e.target.value))} />
</label>


<button type="submit" className="primary">Load Bears</button>
<button type="button" onClick={onSurprise}>Surprise Me 🎲</button>
</form>
);
}