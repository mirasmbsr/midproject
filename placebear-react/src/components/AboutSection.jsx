export default function AboutSection() {
return (
<main>
<h1>About Us</h1>
<p className="muted">Demo для защиты по React: компоненты, пропсы, события, хуки, внешний API.</p>


<section className="card" style={{ marginTop: 16 }}>
<h3>Кто мы</h3>
<p>
Учебный проект, показывающий архитектуру Frontend и хорошие практики React. В нём есть
условная навигация без роутера и работа с API <strong>Placebear</strong>.
</p>
</section>


<section className="card" style={{ marginTop: 16 }}>
<h3>Контакты</h3>
<ul>
<li>Email: demo@example.com</li>
<li>Telegram: @demo</li>
<li>GitHub: github.com/demo</li>
</ul>
</section>
</main>
);
}