'use client';

import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

/**
 * Scroll-reveal wrapper (replaces the "additional JS" block of script.js).
 * Renders the element itself (no extra wrapper):
 *   <Reveal as="h2" variant="hm-l" delay={0.15}>Title</Reveal>
 * variant: '' | 'hm-l' (from left) | 'hm-r' (from right) | 'hm-z' (zoom)
 */
export default function Reveal({
  as: Tag = 'div',
  variant = '',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // the hidden state only applies once JS is running
    document.documentElement.classList.add('hm-ready');
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // after the reveal, drop helper classes so hover effects / own transitions behave normally again
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setDone(true), 1100 + delay * 1000);
    return () => clearTimeout(t);
  }, [shown, delay]);

  const classes = done
    ? className
    : [className, 'hm-rv', variant, shown && 'in'].filter(Boolean).join(' ');

  return (
    <Tag
      ref={ref}
      className={classes || undefined}
      style={done ? style : { '--d': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
