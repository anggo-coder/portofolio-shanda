import React from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { previewData } from '../data/previewData';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '+=120%',
          scrub: true,
          markers: true
        }
      });

      tl.from('.hero-title', { opacity: 0, y: -50 })
        .from('.hero-subtitle', { opacity: 0, y: 50 }, '-=0.5');
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className='hero'>
      <h1 className='hero-title'>{previewData.hero.title}</h1>
      <h2 className='hero-subtitle'>{previewData.hero.subtitle}</h2>
      <button className='primary-button'>{previewData.hero.primaryButton}</button>
      <button className='secondary-button'>{previewData.hero.secondaryButton}</button>
    </section>
  );
};

export default Hero;