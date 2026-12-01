import { useEffect, useRef, useState } from 'react';
import { previewData } from '../data/previewData';
import './Works.css';

const categories = [...new Set(previewData.works.map((work) => work.category))];

function Works() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeWork, setActiveWork] = useState(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);

  const visibleWorks = activeCategory === 'all'
    ? previewData.works
    : previewData.works.filter((work) => work.category === activeCategory);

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

  function openWork(work, event) {
    returnFocusRef.current = event.currentTarget;
    setActiveWork(work);
  }

  function handleDialogKeyDown(event) {
    if (event.key === 'Tab') {
      event.preventDefault();
      closeButtonRef.current?.focus();
    }
  }

  function closeDialog() {
    setActiveWork(null);
  }

  return (
    <section id="karya" className="works">
      <header className="works-heading">
        <p className="works-kicker">[Contoh] Pilihan proyek</p>
        <h2>[Contoh] Karya</h2>
        <p>[Contoh] Kumpulan karya pilihan beserta ringkasan proses dan peran.</p>
      </header>

      <div className="works-filters" role="group" aria-label="[Contoh] Filter kategori karya">
        <button
          type="button"
          className="works-filter"
          aria-pressed={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
        >
          [Contoh] Semua kategori
        </button>
        {categories.map((category) => (
          <button
            type="button"
            className="works-filter"
            aria-pressed={activeCategory === category}
            key={category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {visibleWorks.length > 0 ? (
        <div className="works-grid">
          {visibleWorks.map((work) => (
            <article className="works-card" key={work.id}>
              <div
                className="works-visual"
                data-visual={work.visual}
                role="img"
                aria-label="[Contoh] Visual pratinjau karya"
              >
                <span>[Contoh] Pratinjau karya</span>
              </div>
              <div className="works-card-content">
                <div className="works-card-meta">
                  <p>{work.category}</p>
                  <p>{work.year}</p>
                </div>
                <h3>{work.title}</h3>
                <p className="works-summary">{work.summary}</p>
                <button
                  type="button"
                  className="works-open"
                  onClick={(event) => openWork(work, event)}
                >
                  [Contoh] Lihat detail karya
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="works-empty">[Contoh] Belum ada karya pada kategori ini.</p>
      )}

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
              aria-label="[Contoh] Tutup detail karya"
              ref={closeButtonRef}
              onClick={closeDialog}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <p className="works-dialog-category">{activeWork.category}</p>
            <h3 id="works-dialog-title">{activeWork.title}</h3>
            <p className="works-dialog-year">{activeWork.year}</p>
            <p>{activeWork.detail}</p>
            <h4>[Contoh] Peran dalam proyek</h4>
            <p>{activeWork.contribution}</p>
            <h4>[Contoh] Perangkat</h4>
            <ul>
              {activeWork.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

export default Works;
