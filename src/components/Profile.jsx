import { portfolioData } from '../data/portfolioData';
import './Profile.css';

const imageUrls = import.meta.glob('../assets/images/*.{avif,jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url'
});

const Profile = () => {
  const profileImage = portfolioData.images.profile;
  const profileImageUrl = Object.entries(imageUrls).find(([path]) => (
    path.endsWith(`/${profileImage.src.split('/').pop()}`)
  ))?.[1];

  return (
    <section id='profil' className='profile'>
      <figure className='profile-card'>
        {profileImageUrl ? (
          <img
            className='profile-image'
            src={profileImageUrl}
            alt={profileImage.alt}
            width='400'
            height='500'
            loading='lazy'
          />
        ) : (
          <>
            <svg className='profile-fallback-art' viewBox='0 0 240 300' aria-hidden='true'>
              <path d='M24 276V112C24 57 67 18 120 18s96 39 96 94v164' fill='none' stroke='var(--color-accent)' strokeWidth='10' />
              <circle cx='120' cy='112' r='38' fill='var(--color-accent-2)' />
              <path d='M54 264c8-55 33-84 66-84s58 29 66 84' fill='var(--color-surface)' />
            </svg>
            <figcaption>{profileImage.fallbackLabel}</figcaption>
          </>
        )}
      </figure>
      <div className='profile-narrative'>
        <h2>{portfolioData.profile.title}</h2>
        <p>{portfolioData.profile.introduction}</p>
        <div className='highlights'>
          {portfolioData.profile.highlights.map((highlight, index) => (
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