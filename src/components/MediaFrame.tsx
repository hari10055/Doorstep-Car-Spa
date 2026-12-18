import { useState } from 'react';
import { Car } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E4EAF1] via-[#EEF1F5] to-[#DCE4EE] text-ink-muted p-6 text-center ${className}`}
      >
        <Car className="w-8 h-8 text-accent/70" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-sm font-medium text-ink">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-surface-subtle ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
