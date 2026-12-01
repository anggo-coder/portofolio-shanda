import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { previewData } from '../data/previewData';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Profile.css';

const Profile = () => {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, { opacity: 0, y: 50 });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id='profil' className='profile' ref={sectionRef}>
      <div className='profile-card'>
        <h3>[Contoh] Profil</h3>
      </div>
      <div className='profile-narrative'>
        <p>{previewData.profile.introduction}</p>
        <div className='highlights'>
          {previewData.profile.highlights.map((highlight, index) => (
            <div key={index} className='highlight-card'>
              {highlight}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;