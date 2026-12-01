import { useEffect } from 'react';
import { initScroll } from './lib/scroll';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Profile from './components/Profile';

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
        <section id="roadmap">
          <h2>[Contoh] Roadmap</h2>
        </section>
        <section id="karya">
          <h2>[Contoh] Karya</h2>
        </section>
        <section id="kontak">
          <h2>[Contoh] Kontak</h2>
        </section>
      </main>
    </>
  );
}

export default App;
