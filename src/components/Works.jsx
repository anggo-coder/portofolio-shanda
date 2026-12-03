import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Filter, X } from 'lucide-react';
import { usePortfolioData } from '../lib/portfolioDataContext';
import { getVideoEmbedUrl } from '../lib/videoEmbed';
import ImageFrame from './ImageFrame';
import './Works.css';

function getWorkImage(work) {
  const image = work.cover || work.image;
  return image || {
    src: `../assets/images/${work.id}.webp`,
    alt: `Sampul karya ${work.title}`
  };
}

function getExternalUrl(value) {
  return typeof value === 'string' && /^https:\/\/\S+$/i.test(value) ? value : null;
}

function Works() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeWork, setActiveWork] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [failedVideoUrl, setFailedVideoUrl] = useState('');
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);
  const { works } = usePortfolioData();
  const activeCategoryLabel = works.categories.find(
    (category) => category.id === activeCategory
  )?.label;

  const visibleWorks = activeCategory === 'all'
    ? works.items
    : works.items.filter((work) => work.category === activeCategory);
  const dialogImages = activeWork
    ? activeWork.gallery?.length
      ? activeWork.gallery
      : [getWorkImage(activeWork)]
    : [];
  const activeImage = dialogImages[activeImageIndex];
  const activeWorkIsVideo = activeWork
    && (activeWork.category === 'video-konten' || activeWork.type === 'Video Konten');
  const videoUrl = activeWorkIsVideo ? getExternalUrl(activeWork.videoUrl) : null;
  const videoEmbedUrl = videoUrl ? getVideoEmbedUrl(videoUrl) : null;

  useEffect(() => {
    if (!activeWork) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setActiveWork(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
      returnFocusRef.current?.focus();
    };
  }, [activeWork]);

  useEffect(() => {
    setActiveImageIndex(0);
    setFailedVideoUrl('');
  }, [activeWork?.id]);

  function openWork(work, event) {
    returnFocusRef.current = event.currentTarget;
    setActiveWork(work);
  }

  function handleDialogKeyDown(event) {
    if (event.key === 'ArrowLeft' && dialogImages.length > 1) {
      event.preventDefault();
      setActiveImageIndex((index) => (index - 1 + dialogImages.length) % dialogImages.length);
      return;
    }
    if (event.key === 'ArrowRight' && dialogImages.length > 1) {
      event.preventDefault();
      setActiveImageIndex((index) => (index + 1) % dialogImages.length);
      return;
    }
    if (event.key !== 'Tab') return;

    const focusableElements = Array.from(
      event.currentTarget.querySelectorAll('a[href], button:not([disabled]), iframe')
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      event.preventDefault();
      closeButtonRef.current?.focus();
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function closeDialog() {
    setActiveWork(null);
  }

  return (
    <section id="karya" className="works">
      <header className="works-heading">
        <p className="works-kicker">{works.kicker}</p>
        <h2>{works.title}</h2>
        <p>{works.introduction}</p>
      </header>

      <p className="works-filter-label">
        <Filter aria-hidden="true" size={18} />
        Pilih kategori
      </p>
      <div className="works-filters" role="group" aria-label="Filter kategori karya">
        <button
          type="button"
          className="works-filter"
          aria-pressed={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
        >
          Semua
        </button>
        {works.categories.map((category) => (
          <button
            type="button"
            className="works-filter"
            aria-pressed={activeCategory === category.id}
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {visibleWorks.length > 0 ? (
          <div className="works-grid">
            {visibleWorks.map((work) => (
              <article className="works-card" key={work.id}>
                <ImageFrame
                  className="works-visual"
                  image={getWorkImage(work)}
                  alt={getWorkImage(work).alt || `Sampul karya ${work.title}`}
                  fallbackLabel={`Contoh: sampul karya ${work.title} belum tersedia.`}
                  variant="project"
                />
                <div className="works-card-content">
                  <div className="works-card-meta">
                    <p>{works.categories.find((category) => category.id === work.category)?.label || work.category}</p>
                    {work.year && <p>{work.year}</p>}
                  </div>
                  <h3>{work.title}</h3>
                  {work.summary && <p className="works-summary">{work.summary}</p>}
                  <button
                    type="button"
                    className="works-open"
                    onClick={(event) => openWork(work, event)}
                  >
                    Lihat detail karya
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="works-empty">
            {activeCategoryLabel
              ? `Belum ada karya dalam kategori ${activeCategoryLabel}.`
              : works.emptyMessage}
          </p>
        )}
      </div>

      {activeWork && (
        <div
          className="works-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            className="works-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="works-dialog-title"
            tabIndex="-1"
            onKeyDown={handleDialogKeyDown}
          >
            <button
              type="button"
              className="works-close"
              aria-label="Tutup detail karya"
              ref={closeButtonRef}
              onClick={closeDialog}
            >
              <X aria-hidden="true" size={20} />
            </button>
            <div className="works-dialog-gallery">
              <ImageFrame
                className="works-dialog-image"
                image={activeImage}
                alt={activeImage?.alt || `Sampul karya ${activeWork.title}`}
                fallbackLabel={`Contoh: sampul karya ${activeWork.title} belum tersedia.`}
                variant="project"
              />
              {dialogImages.length > 1 && (
                <div className="works-gallery-controls" aria-label="Navigasi galeri karya">
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex(
                      (index) => (index - 1 + dialogImages.length) % dialogImages.length
                    )}
                    aria-label="Gambar sebelumnya"
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <span aria-live="polite">
                    Gambar {activeImageIndex + 1} dari {dialogImages.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex(
                      (index) => (index + 1) % dialogImages.length
                    )}
                    aria-label="Gambar berikutnya"
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
              )}
            </div>
            {videoEmbedUrl && failedVideoUrl !== videoUrl && (
              <iframe
                className="works-video-embed"
                src={videoEmbedUrl}
                title={`Video karya ${activeWork.title}`}
                width="560"
                height="315"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onError={() => setFailedVideoUrl(videoUrl)}
              />
            )}
            <p className="works-dialog-category">
              {works.categories.find((category) => category.id === activeWork.category)?.label || activeWork.category}
            </p>
            <h3 id="works-dialog-title">{activeWork.title}</h3>
            {activeWork.year && <p className="works-dialog-year">{activeWork.year}</p>}
            {activeWork.detail && <p>{activeWork.detail}</p>}
            {activeWork.contribution && (
              <>
                <h4>Peran dalam proyek</h4>
                <p>{activeWork.contribution}</p>
              </>
            )}
            {activeWork.tools?.length > 0 && (
              <>
                <h4>Perangkat</h4>
                <ul>
                  {activeWork.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </>
            )}
            {(activeWorkIsVideo ? videoUrl : getExternalUrl(activeWork.url)) && (
              <a
                className="works-external-link"
                href={activeWorkIsVideo ? videoUrl : getExternalUrl(activeWork.url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink aria-hidden="true" size={18} />
                {activeWorkIsVideo ? 'Buka video di platform' : 'Buka karya'}
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Works;
