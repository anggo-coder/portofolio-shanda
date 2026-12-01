import { useEffect } from 'react';
import { initScroll } from './lib/scroll';
import './styles/base.css';

export function App() {
  useEffect(() => {
    const { destroy } = initScroll();
    return () => {
      destroy();
    };
  }, []);

  return (
    <main>
      <section id="hero">
        <h1>Hero Section [Contoh]</h1>
      </section>
      <section id="profil">
        <h2>Profil Section [Contoh]</h2>
      </section>
      <section id="roadmap">
        <h2>Roadmap Section [Contoh]</h2>
      </section>
      <section id="karya">
        <h2>Karya Section [Contoh]</h2>
      </section>
      <section id="kontak">
        <h2>Kontak Section [Contoh]</h2>
      </section>
    </main>
  );
}

export default App;
