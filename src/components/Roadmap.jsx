import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioData } from '../lib/portfolioDataContext';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Roadmap.css';

gsap.registerPlugin(ScrollTrigger);

function Roadmap() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { roadmap } = usePortfolioData();
  const groups = [
    { id: 'education', ...roadmap.education },
    { id: 'achievements', ...roadmap.achievements }
  ];

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '.roadmap-card, .roadmap-empty',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.roadmap-columns',
            start: 'top 85%',
            once: true
          }
        }
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section id="roadmap" className="roadmap" ref={sectionRef}>
      <header className="roadmap-heading">
        <h2>{roadmap.title}</h2>
        <p>{roadmap.introduction}</p>
      </header>
      <div className="roadmap-columns">
        {groups.map((group) => (
          <section className="roadmap-group" key={group.id} aria-labelledby={`roadmap-${group.id}`}>
            <h3 id={`roadmap-${group.id}`} className="roadmap-group-title">{group.title}</h3>
            <ol className="roadmap-list" aria-label={group.title}>
              {group.items.length ? (
                group.items.map((step) => (
                  <li className="roadmap-item" key={step.id}>
                    <span className="roadmap-marker" aria-hidden="true" />
                    <article className="roadmap-card">
                      <p className="roadmap-period">{step.period}</p>
                      <h4>{step.title}</h4>
                      <p className="roadmap-summary">{step.summary}</p>
                      <p className="roadmap-detail">{step.detail}</p>
                    </article>
                  </li>
                ))
              ) : (
                <li className="roadmap-item">
                  <span className="roadmap-marker" aria-hidden="true" />
                  <p className="roadmap-empty">{group.emptyMessage}</p>
                </li>
              )}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}

export default Roadmap;