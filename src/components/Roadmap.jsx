import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Roadmap.css';

gsap.registerPlugin(ScrollTrigger);

function Roadmap() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { roadmap } = portfolioData;

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '.roadmap-card',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.roadmap-list',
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
        <p className="roadmap-kicker">{roadmap.kicker}</p>
        <h2>{roadmap.title}</h2>
        <p>{roadmap.introduction}</p>
      </header>
      {roadmap.items.length ? (
        <ol className="roadmap-list" aria-label="Pendidikan dan pengalaman">
          {roadmap.items.map((step) => (
            <li className="roadmap-item" key={step.id}>
              <span className="roadmap-marker" aria-hidden="true" />
              <article className="roadmap-card">
                <p className="roadmap-period">{step.period}</p>
                <h3>{step.title}</h3>
                <p className="roadmap-summary">{step.summary}</p>
                <p className="roadmap-detail">{step.detail}</p>
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="roadmap-empty">Informasi pendidikan dan pengalaman belum tersedia.</p>
      )}
    </section>
  );
}

export default Roadmap;
