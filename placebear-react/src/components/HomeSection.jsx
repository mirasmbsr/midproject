import { useState } from "react";
import Header from "./Header.jsx";
import Controls from "./Controls.jsx";
import BearGrid from "./BearGrid.jsx";


export default function HomeSection() {
const [width, setWidth] = useState(200);
const [height, setHeight] = useState(300);
const [count, setCount] = useState(6);
const [reloadKey, setReloadKey] = useState(0);


const handleLoad = () => setReloadKey((k) => k + 1);
const handleSurprise = () => {
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
setWidth(rand(150, 500));
setHeight(rand(150, 500));
setCount(rand(4, 12));
setReloadKey((k) => k + 1);
};


return (
<main>
<Header />
<Controls
width={width}
height={height}
count={count}
setWidth={setWidth}
setHeight={setHeight}
setCount={setCount}
onLoad={handleLoad}
onSurprise={handleSurprise}
/>
<BearGrid width={width} height={height} count={count} reloadKey={reloadKey} />
</main>
);
}