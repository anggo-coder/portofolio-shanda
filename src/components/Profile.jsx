import { CalendarDays, GraduationCap, MessagesSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ImageFrame from './ImageFrame';
import './Profile.css';

const highlightIcons = {
  'Ilmu Komunikasi': MessagesSquare,
  'UPN Veteran Jawa Timur': GraduationCap,
  'Angkatan 2024': CalendarDays
};

const Profile = () => {
  return (
    <section id='profil' className='profile'>
      <ImageFrame
        className='profile-card'
        image={portfolioData.images.profile}
        fallbackLabel={portfolioData.images.profile.fallbackLabel}
      />
      <div className='profile-narrative'>
        <h2>{portfolioData.profile.title}</h2>
        <p>{portfolioData.profile.introduction}</p>
        <div className='highlights'>
          {portfolioData.profile.highlights.map((highlight) => {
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