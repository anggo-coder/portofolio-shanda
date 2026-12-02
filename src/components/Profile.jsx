import { CalendarDays, GraduationCap, MessagesSquare } from 'lucide-react';
import { usePortfolioData } from '../lib/portfolioDataContext';
import ImageFrame from './ImageFrame';
import './Profile.css';

const highlightIcons = {
  'Ilmu Komunikasi': MessagesSquare,
  'UPN Veteran Jawa Timur': GraduationCap,
  'Angkatan 2024': CalendarDays
};

const Profile = () => {
  const { images, profile } = usePortfolioData();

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
        <div className='highlights'>
          {profile.highlights.map((highlight) => {
            const Icon = highlightIcons[highlight];

            return (
              <article key={highlight} className='highlight-card'>
                {Icon && <Icon aria-hidden='true' size={20} />}
                <span>{highlight}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Profile;