import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { previewData } from '../data/previewData';
import { scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Hero.css';

const Hero = () => {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });

      intro.from('.hero-title', { opacity: 0, y: 24, duration: 0.65 })
        .from('.hero-subtitle', { opacity: 0, y: 18, duration: 0.5 }, '-=0.35')
        .from('.hero-actions > *', { opacity: 0, y: 12, duration: 0.4, stagger: 0.08 }, '-=0.25');
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className='hero' id='hero' ref={sectionRef}>
      <h1 className='hero-title'>{previewData.hero.title}</h1>
      <h2 className='hero-subtitle'>{previewData.hero.subtitle}</h2>
      <div className='hero-actions'>
        <button className='primary-button' onClick={() => scrollToId('karya')}>
          {previewData.hero.primaryButton}
        </button>
        <button className='secondary-button' onClick={() => scrollToId('kontak')}>
          {previewData.hero.secondaryButton}
        </button>
      </div>
    </section>
  );
};

export default Hero;