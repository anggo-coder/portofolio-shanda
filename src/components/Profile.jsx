import React from 'react';
import { gsap } from 'gsap';
import { previewData } from '../data/previewData';
import './Profile.css';

const Profile = () => {
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.profile', { opacity: 0, y: 50 });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id='profil' className='profile'>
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