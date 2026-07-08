import { useState } from 'react';
import { ImageOff } from 'lucide-react';


/**
 * BlogImage — reusable image with:
 *  - lazy loading
 *  - smooth fade-in on load
 *  - gradient placeholder while loading
 *  - graceful error fallback (no broken icon)
 *  - responsive sizing via className
 */
const BlogImage = ({
  src,
  alt = '',
  className = 'h-60 w-full object-cover',
  gradient = 'from-violet-500 to-pink-500',
}) => {
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'

  const isError   = status === 'error';
  const isLoaded  = status === 'loaded';

  return (
    <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${className}`}>

      {/* Gradient shimmer shown while loading or on error */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`}
        />
      )}

      {/* Error state — friendly placeholder, no broken icon */}
      {isError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
        >
          <ImageOff
            size={28}
            className="text-white/60"
            aria-hidden="true"
            focusable="false"
          />
          <span className="text-xs font-medium text-white/60">Image unavailable</span>
        </div>
      )}

      {/* Actual image — invisible until loaded */}
      {!isError && src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  );
};


export default BlogImage;
