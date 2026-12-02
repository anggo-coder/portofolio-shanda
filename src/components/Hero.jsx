import { useEffect, useRef } from 'react';
import { FolderOpen, Mail } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true
        }
      });

      timeline.fromTo(
        backgroundRef.current,
        { scale: 1.14 },
        { scale: 1, duration: 1, ease: 'none' },
        0
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className='hero' id='beranda' ref={sectionRef}>
      <img
        className='hero-background'
        src={portfolioData.images.hero.src}
        alt={portfolioData.images.hero.alt}
        width='2752'
        height='1536'
        fetchPriority='high'
        decoding='async'
        ref={backgroundRef}
      />
      <div className='hero-stage'>
        <div className='hero-copy'>
          <h1 className='hero-title'>{portfolioData.hero.title}</h1>
          <p className='hero-subtitle'>{portfolioData.hero.subtitle}</p>
          <div className='hero-actions'>
            <button className='primary-button' type='button' onClick={() => scrollToId('karya')}>
              <FolderOpen aria-hidden='true' size={18} />
              {portfolioData.hero.primaryButton}
            </button>
            <button className='secondary-button' type='button' onClick={() => scrollToId('kontak')}>
              <Mail aria-hidden='true' size={18} />
              {portfolioData.hero.secondaryButton}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
