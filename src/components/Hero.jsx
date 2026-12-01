import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { previewData } from '../data/previewData';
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

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          scrub: true,
        }
      });

      tl.from('.hero-title', { opacity: 0, y: -50 })
        .from('.hero-subtitle', { opacity: 0, y: 50 }, '-=0.5');
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className='hero' id='hero' ref={sectionRef}>
      <h1 className='hero-title'>{previewData.hero.title}</h1>
      <h2 className='hero-subtitle'>{previewData.hero.subtitle}</h2>
      <button className='primary-button' onClick={() => scrollToId('karya')}>
        {previewData.hero.primaryButton}
      </button>
      <button className='secondary-button' onClick={() => scrollToId('kontak')}>
        {previewData.hero.secondaryButton}
      </button>
    </section>
  );
};

export default Hero;