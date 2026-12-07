'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Logic for a horizontal slider (replaces the "generic slider" in your about-us script.js).
 * Items per view come from the CSS variable --per on the slider element, so all
 * breakpoints stay in CSS.
 *
 *   const slider = useSlider(items.length, (i) => ...optional callback with the new index);
 *   <Slider slider={slider}>...items...</Slider>
 *   <button onClick={() => slider.go(-1)} disabled={!slider.canPrev} />
 */
export default function useSlider(count, onChange) {
  const rootRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [per, setPer] = useState(1);

  const max = Math.max(0, count - per);
  const current = Math.min(index, max);

  // read items-per-view from CSS (--per) on mount and on resize
  useEffect(() => {
    const read = () => {
      const el = rootRef.current;
      if (!el) return;
      setPer(parseInt(getComputedStyle(el).getPropertyValue('--per')) || 1);
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);

  const go = useCallback(
    (dir) => {
      const next = Math.min(Math.max(current + dir, 0), max);
      setIndex(next);
      onChange?.(next);
    },
    [current, max, onChange]
  );

  // swipe / drag left-right (more than 50px) changes slide
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  }, [go]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let startX = null;
    const down = (e) => {
      startX = e.clientX;
    };
    const up = (e) => {
      if (startX !== null && Math.abs(e.clientX - startX) > 50) goRef.current(e.clientX < startX ? 1 : -1);
      startX = null;
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return { rootRef, index: current, go, canPrev: current > 0, canNext: current < max };
}
