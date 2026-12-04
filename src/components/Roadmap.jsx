import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { usePortfolioData } from '../lib/portfolioDataContext';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Roadmap.css';

function Roadmap() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { roadmap } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState('education');
  const activeCategoryLabel = roadmap.categories.find(
    (category) => category.id === activeCategory
  )?.label;
  const activeItems = roadmap.items[activeCategory] || [];

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray('.roadmap-card');
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }
      );
    }, sectionRef);

    return () => context.revert();
  }, [activeCategory, reducedMotion]);

  return (
    <section id="roadmap" className="roadmap" ref={sectionRef}>
      <header className="roadmap-heading">
        <h2>{roadmap.title}</h2>
        <p>{roadmap.introduction}</p>
      </header>
      <div className="roadmap-filters" role="group" aria-label="Kategori riwayat hidup">
        {roadmap.categories.map((category) => (
          <button
            type="button"
            className="roadmap-filter"
            aria-pressed={activeCategory === category.id}
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="roadmap-content" aria-live="polite" aria-atomic="true">
        {activeItems.length ? (
          <ol className="roadmap-list" aria-label={activeCategoryLabel}>
            {activeItems.map((step) => (
              <li className="roadmap-item" key={step.id}>
                <span className="roadmap-marker" aria-hidden="true" />
                <article className="roadmap-card">
                  <p className="roadmap-period">{step.period}</p>
                  <h3>{step.institution || step.title}</h3>
                  {step.institution && <p className="roadmap-position">{step.title}</p>}
                  {step.summary && <p className="roadmap-summary">{step.summary}</p>}
                  {step.detail && <p className="roadmap-detail">{step.detail}</p>}
                </article>
              </li>
            ))}
          </ol>
        ) : (
          <p className="roadmap-empty">{roadmap.emptyMessage}</p>
        )}
      </div>
    </section>
  );
}

export default Roadmap;