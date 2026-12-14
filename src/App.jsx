import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import CompCard from './components/CompCard';
import Hero from './sections/Hero';
import About from './sections/About';
import Portfolio from './sections/Portfolio';
import Contact from './sections/Contact';
import { COMPCARD_HASH } from './lib/navigation';

// Fades in elements marked `.reveal` the first time they scroll into view.
function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// The comp card is open whenever the address ends in #compcard.
function useCompCard() {
  const [open, setOpen] = useState(() => window.location.hash === COMPCARD_HASH);

  useEffect(() => {
    const onHashChange = () => setOpen(window.location.hash === COMPCARD_HASH);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === COMPCARD_HASH) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return [open, close];
}

function App() {
  useReveal();
  const [compCardOpen, closeCompCard] = useCompCard();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>© {new Date().getFullYear()} Léon · Mannequin à Paris</span>
          <a href="#top">Haut de page ↑</a>
        </div>
      </footer>
      {compCardOpen && <CompCard onClose={closeCompCard} />}
    </>
  );
}

export default App;
