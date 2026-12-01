import { useEffect, useRef } from 'react';
import { FolderOpen, Mail } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../lib/useReducedMotion';
import ImageFrame from './ImageFrame';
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
      gsap.from('.hero-copy', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
      });

      gsap.to('.hero-visual-motion', {
        y: -24,
        opacity: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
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
            <FolderOpen aria-hidden='true' size={18} />
            {portfolioData.hero.primaryButton}
          </button>
          <button className='secondary-button' onClick={() => scrollToId('kontak')}>
            <Mail aria-hidden='true' size={18} />
            {portfolioData.hero.secondaryButton}
          </button>
        </div>
      </div>
      <div className='hero-visual-motion'>
        <ImageFrame
          className='hero-visual'
          image={portfolioData.images.profileCover}
          alt={portfolioData.images.profileCover.alt}
          fallbackLabel={portfolioData.images.profile.fallbackLabel}
          caption={portfolioData.hero.visualLabel}
          priority
        />
      </div>
    </section>
  );
};

export default Hero;
