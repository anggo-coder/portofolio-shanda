import { usePortfolioData } from '../lib/portfolioDataContext';
import ImageFrame from './ImageFrame';
import './Profile.css';

function getCvUrl(profile) {
  return [profile.cvFileUrl, profile.cvUrl].find((candidate) => {
    if (typeof candidate !== 'string') return false;

    try {
      const url = new URL(candidate);
      return url.protocol === 'https:' && !url.username && !url.password;
    } catch {
      return false;
    }
  }) || '';
}

const Profile = () => {
  const { images, profile } = usePortfolioData();
  const cvUrl = getCvUrl(profile);

  return (
    <section id='profil' className='profile'>
      <ImageFrame
        className='profile-card'
        image={images.profile}
        fallbackLabel={images.profile.fallbackLabel}
      />
      <div className='profile-narrative'>
        <h2>{profile.title}</h2>
        <p>{profile.introduction}</p>
        <div className='profile-actions'>
          {cvUrl ? (
            <a className='profile-resume' href={cvUrl} target='_blank' rel='noopener noreferrer'>
              Resume / CV
            </a>
          ) : (
            <>
              <button
                className='profile-resume'
                type='button'
                disabled
                aria-describedby='profile-cv-status'
              >
                Resume / CV
              </button>
              <p className='profile-cv-status' id='profile-cv-status'>CV belum diunggah</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Profile;