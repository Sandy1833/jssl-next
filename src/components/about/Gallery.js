'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { galleryItems } from '@/data/about';
import './Gallery.css';

export default function Gallery() {
  const stripRef = useRef(null);
  const [on, setOn] = useState(0);
  const [dragging, setDragging] = useState(false);
  const hovering = useRef(false);
  const moved = useRef(false);
  const drag = useRef({ down: false, x: 0, left: 0 });

  // the red underline follows the image nearest the left edge of the strip (unless one is hovered)
  const sync = useCallback(() => {
    const strip = stripRef.current;
    if (!strip || hovering.current) return;
    let best = 0;
    let dist = Infinity;
    [...strip.children].forEach((item, k) => {
      const d = Math.abs(item.offsetLeft - strip.scrollLeft);
      if (d < dist) {
        dist = d;
        best = k;
      }
    });
    setOn(best);
  }, []);

  // mouse drag to scroll (touch uses native swipe)
  useEffect(() => {
    const move = (e) => {
      const s = drag.current;
      const strip = stripRef.current;
      if (!s.down || !strip) return;
      if (Math.abs(e.clientX - s.x) > 5) {
        moved.current = true;
        setDragging(true);
      }
      strip.scrollLeft = s.left - (e.clientX - s.x);
    };
    const up = () => {
      drag.current.down = false;
      setDragging(false);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    moved.current = false;
    drag.current = { down: true, x: e.clientX, left: e.currentTarget.scrollLeft };
  };

  return (
    <section className="ab-gal">
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Gallery
        </Reveal>
        <Reveal as="p" className="ab-gsub">
          INSIDE JSSL.
        </Reveal>
        <Reveal as="p" className="ab-lead">
          Explore the facilities, projects, people and community initiatives behind JSSL.
        </Reveal>
      </div>

      <div className="ab-gwrap">
        <div
          ref={stripRef}
          className={`ab-gstrip${dragging ? ' drag' : ''}`}
          onScroll={sync}
          onPointerDown={onPointerDown}
        >
          {galleryItems.map((g, k) => (
            <figure
              key={g.caption + k}
              className={`ab-gitem${on === k ? ' on' : ''}`}
              onMouseEnter={() => {
                hovering.current = true;
                setOn(k);
              }}
              onMouseLeave={() => {
                hovering.current = false;
                sync();
              }}
              onClick={(e) => {
                if (moved.current) return; // ignore the click that ends a drag
                setOn(k);
                e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
            >
              <img src={g.image} alt="" draggable="false" />
              <figcaption className="ab-gcap">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
