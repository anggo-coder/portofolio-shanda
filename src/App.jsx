import { useEffect, useState } from 'react';
import { initScroll } from './lib/scroll';
import { fetchPortfolioData } from './lib/sanity';
import { PortfolioDataContext } from './lib/portfolioDataContext';
import { portfolioData } from './data/portfolioData';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Roadmap from './components/Roadmap';
import Works from './components/Works';
import Contact from './components/Contact';

export function App() {
  const [data, setData] = useState(portfolioData);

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

  useEffect(() => {
    let active = true;
    fetchPortfolioData().then((nextData) => {
      if (active) setData(nextData);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PortfolioDataContext.Provider value={data}>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Profile />
        <Roadmap />
        <Works />
        <Contact />
      </main>
    </PortfolioDataContext.Provider>
  );
}

export default App;
