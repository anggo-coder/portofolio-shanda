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
  const copyRef = useRef(null);
  const visualRef = useRef(null);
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
          scrub: true
        }
      });

      timeline.fromTo(
        visualRef.current,
        { scale: 1.14 },
        { scale: 1, duration: 1, ease: 'none' },
        0
      );
      timeline.fromTo(
        copyRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'none' },
        0.18
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className='hero' id='hero' ref={sectionRef}>
      <div className='hero-stage'>
        <div className='hero-copy' ref={copyRef}>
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
        <div className='hero-visual-motion' ref={visualRef}>
          <ImageFrame
            className='hero-visual'
            image={portfolioData.images.profileCover}
            alt={portfolioData.images.profileCover.alt}
            fallbackLabel={portfolioData.images.profile.fallbackLabel}
            caption={portfolioData.hero.visualLabel}
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
