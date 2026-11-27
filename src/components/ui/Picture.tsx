import { forwardRef, type CSSProperties } from 'react';
import type { Photo } from '../../config/photos';

interface Props {
  [data: `data-${string}`]: string | undefined;
  photo: Photo;
  alt: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  priority?: boolean;
  position?: string;
}

/** Responsive WebP photograph. Below-the-fold images lazy-load; `priority` is reserved for the hero. */
export const Picture = forwardRef<HTMLImageElement, Props>(function Picture(
  { photo, alt, className = '', style, sizes = '100vw', priority = false, position = '50% 50%', ...rest },
  ref,
) {
  return (
    <img
      {...rest}
      ref={ref}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...({ fetchpriority: priority ? 'high' : 'auto' } as Record<string, string>)}
      draggable={false}
      className={className}
      style={{ objectPosition: position, ...style }}
    />
  );
});

/** Clearly identified placeholder for photographs that haven't been supplied yet. */
export function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-[#e9dfcd] text-ink/60 ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(168,68,42,.06) 0 1px, transparent 1px 14px)',
      }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M8 5l1.5-2h5L16 5" />
      </svg>
      <span className="eyebrow text-[0.6rem] text-ink/70">Photo placeholder</span>
      <span className="font-display text-lg italic">{label}</span>
      <span className="text-[0.65rem] tracking-wide text-ink/45">Add in config/weddingData.ts</span>
    </div>
  );
}
