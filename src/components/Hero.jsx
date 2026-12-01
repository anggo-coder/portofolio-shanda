import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.to('.hero-copy', {
        y: -40,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.hero-visual-motion', {
        y: 40,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className='hero' id='hero' ref={sectionRef}>
      <div className='hero-copy'>
        <h1 className='hero-title'>{portfolioData.hero.title}</h1>
        <p className='hero-subtitle'>{portfolioData.hero.subtitle}</p>
        <div className='hero-actions'>
          <button className='primary-button' onClick={() => scrollToId('karya')}>
            {portfolioData.hero.primaryButton}
          </button>
          <button className='secondary-button' onClick={() => scrollToId('kontak')}>
            {portfolioData.hero.secondaryButton}
          </button>
        </div>
      </div>
      <div className='hero-visual-motion'>
        <figure className='hero-visual'>
          <svg
            className='hero-illustration'
            viewBox='0 0 480 360'
            aria-hidden='true'
            focusable='false'
          >
            <path
              d='M64 310V190C64 96 142 30 240 30s176 66 176 160v120'
              fill='none'
              stroke='var(--color-accent)'
              strokeWidth='24'
              strokeLinecap='round'
            />
            <path
              d='M120 310V194c0-63 49-108 120-108s120 45 120 108v116'
              fill='none'
              stroke='var(--color-accent-2)'
              strokeWidth='12'
              strokeLinecap='round'
            />
            <circle cx='240' cy='204' r='66' fill='var(--color-surface)' />
            <rect
              x='205'
              y='169'
              width='70'
              height='70'
              rx='18'
              fill='var(--color-accent)'
              transform='rotate(45 240 204)'
            />
          </svg>
          <figcaption>{portfolioData.hero.visualLabel}</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
