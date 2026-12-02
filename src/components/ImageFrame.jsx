import { useState } from 'react';
import './ImageFrame.css';

const imageUrls = import.meta.glob('../assets/images/*.{avif,jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url'
});

function resolveImageUrl(image) {
  const source = typeof image === 'string' ? image : image?.src;
  if (!source) return undefined;
  if (/^https:\/\//i.test(source)) return source;
  if (source.startsWith('/')) return source;

  const filename = source.split('/').pop();
  return Object.entries(imageUrls).find(([path]) => path.endsWith(`/${filename}`))?.[1];
}

function ImageFrame({
  image,
  alt,
  fallbackLabel,
  caption,
  className = '',
  variant = 'portrait',
  priority = false
}) {
  const imageUrl = resolveImageUrl(image);
  const [failedUrl, setFailedUrl] = useState('');
  const imageAlt = (typeof image === 'object' && image?.alt) || alt;
  const showImage = imageUrl && failedUrl !== imageUrl;

  return (
    <figure className={`image-frame ${className}`}>
      {showImage ? (
        <img
          className='image-frame__image'
          src={imageUrl}
          alt={imageAlt || ''}
          width='480'
          height='600'
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding='async'
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <div className={`image-frame__fallback image-frame__fallback--${variant}`}>
          <svg
            className='image-frame__illustration'
            viewBox='0 0 360 420'
            aria-hidden='true'
            focusable='false'
          >
            <path
              d='M34 390V180C34 87 94 28 180 28s146 59 146 152v210'
              fill='none'
              stroke='currentColor'
              strokeWidth='12'
              strokeLinecap='round'
            />
            {variant === 'portrait' ? (
              <>
                <circle cx='180' cy='166' r='54' fill='var(--color-accent-2)' />
                <path
                  d='M82 372c10-88 47-132 98-132s88 44 98 132'
                  fill='var(--color-accent)'
                />
              </>
            ) : (
              <>
                <rect
                  x='96'
                  y='114'
                  width='168'
                  height='196'
                  rx='18'
                  fill='var(--color-surface)'
                  stroke='var(--color-accent-2)'
                  strokeWidth='6'
                />
                <path
                  d='M128 166h104M128 204h104M128 242h72'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='8'
                  strokeLinecap='round'
                />
              </>
            )}
          </svg>
          <span className='image-frame__placeholder'>
            {fallbackLabel || `Contoh: ${imageAlt || alt || 'Gambar'} belum tersedia.`}
          </span>
        </div>
      )}
      {caption && <figcaption className='image-frame__caption'>{caption}</figcaption>}
    </figure>
  );
}

export default ImageFrame;
