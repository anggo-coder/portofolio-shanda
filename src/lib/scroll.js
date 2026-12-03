import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis = null;

export function initScroll() {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lenis = null;
  let tickerCallback = null;

  const stopLenis = () => {
    if (!lenis) return;

    gsap.ticker.remove(tickerCallback);
    lenis.destroy();
    if (globalLenis === lenis) globalLenis = null;
    lenis = null;
    tickerCallback = null;
  };

  const startLenis = () => {
    if (lenis || motionPreference.matches) return;

    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    globalLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    tickerCallback = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  };

  const handleMotionPreferenceChange = () => {
    if (motionPreference.matches) {
      stopLenis();
    } else {
      startLenis();
    }
  };

  motionPreference.addEventListener('change', handleMotionPreferenceChange);
  startLenis();

  return {
    destroy: () => {
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      stopLenis();
    },
  };
}

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (globalLenis && !prefersReduced) {
      globalLenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }
}
