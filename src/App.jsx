import { useEffect } from 'react';
import { initScroll } from './lib/scroll';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Roadmap from './components/Roadmap';
import Works from './components/Works';

export function App() {
  useEffect(() => {
    const scroller = initScroll();
    return () => {
      if (typeof scroller === 'function') {
        scroller();
      } else {
        scroller?.destroy?.();
      }
    };
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Profile />
        <Roadmap />
        <Works />
        <section id="kontak">
          <h2>[Contoh] Kontak</h2>
        </section>
      </main>
    </>
  );
}

export default App;
