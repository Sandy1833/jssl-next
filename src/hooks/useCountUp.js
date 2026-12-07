'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Count-up animation that starts when the element scrolls into view.
 *   const [ref, progress] = useCountUp();
 *   <div ref={ref}>{Math.round(250 * progress)}+</div>
 * progress goes 0 -> 1 (ease-out). It starts at 1 so server-rendered HTML shows the final numbers.
 */
export default function useCountUp({ duration = 1400, threshold = 0.5 } = {}) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let t0;
        const step = (t) => {
          t0 ??= t;
          const p = Math.min((t - t0) / duration, 1);
          setProgress(1 - Math.pow(1 - p, 3));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [duration, threshold]);

  return [ref, progress];
}
