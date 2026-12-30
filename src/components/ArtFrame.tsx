import { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

interface ArtFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle: string;
  fallbackBgClass?: string;
  loading?: 'eager' | 'lazy';
  objectFit?: 'cover' | 'contain';
}

export function ArtFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  fallbackBgClass = 'bg-[#F5EFE6]',
  loading = 'lazy',
  objectFit = 'cover',
}: ArtFrameProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${fallbackBgClass} ${className}`}
      >
        <Compass className="h-7 w-7 text-[#5C554C]" aria-hidden="true" />
        <p className="font-serif text-lg text-[#1F1D1A]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${fallbackBgClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
      />
    </div>
  );
}
