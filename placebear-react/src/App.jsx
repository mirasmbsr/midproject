import { useState } from "react";
import HomeSection from "./components/HomeSection.jsx";
import AboutSection from "./components/AboutSection.jsx";


export default function App() {
const [tab, setTab] = useState("home"); // "home" | "about"


return (
<div className="container">
<nav className="nav">
<div className="brand">🐻 Placebear</div>
<div className="links">
<button className={tab === "home" ? "active" : ""} onClick={() => setTab("home")}>Home</button>
<button className={tab === "about" ? "active" : ""} onClick={() => setTab("about")}>About</button>
</div>
</nav>


{tab === "home" ? <HomeSection /> : <AboutSection />}


<footer className="footer">React hooks • Events • API fetch • Components</footer>
</div>
);
}