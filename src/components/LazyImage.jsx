import { useEffect, useRef, useState } from 'react';

/**
 * Loads an image only once it's near the viewport, and shows a skeleton
 * placeholder until it's ready. Reduces initial page weight on a catalog
 * page that may render dozens of product images.
 */
export default function LazyImage({ src, alt, width, height, style }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        aspectRatio: width && height ? `${width}/${height}` : '1/1',
        overflow: 'hidden',
        borderRadius: 'var(--radius)',
        position: 'relative',
        ...style,
      }}
    >
      {!loaded && <div className="skeleton" style={{ position: 'absolute', inset: 0 }} />}
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        />
      )}
    </div>
  );
}
