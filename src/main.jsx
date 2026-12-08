import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const features = [
  { title: 'Fast', text: 'Built with Vite and React for quick loads and instant dev reloads.' },
  { title: 'Responsive', text: 'Adapts to phones, tablets and desktops.' },
  { title: 'Dark mode', text: "Follows the visitor's system preference." },
];

function App() {
  return (
    <>
      <header>
        <strong>My Static Site</strong>
        <nav><a href="#features">Features</a><a href="#contact">Contact</a></nav>
      </header>

      <main>
        <section className="hero">
          <h1>Your site is live</h1>
          <p>Replace this text with a short description of your project.</p>
          <a className="btn" href="#features">Get started</a>
        </section>

        <section className="grid" id="features">
          {features.map(f => (
            <article className="card" key={f.title}><h2>{f.title}</h2><p>{f.text}</p></article>
          ))}
        </section>
      </main>

      <footer id="contact">
        <p>Contact: hello@example.com</p>
        <p>&copy; {new Date().getFullYear()} My Static Site</p>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
