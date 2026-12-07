'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { impactStats } from '@/data/home';
import './Impact.css';

export default function Impact() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(2);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(1); // 0 -> 1 count-up progress (1 = final numbers, good for SSR)

  // start count-up + highlight cycling once the section is in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // count-up animation (1.2s, ease-out cubic)
  useEffect(() => {
    if (!started) return;
    let raf;
    let t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1200, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  // highlight moves to the next item every 3s (timer restarts when the user clicks an item)
  useEffect(() => {
    if (!started) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % impactStats.length), 3000);
    return () => clearTimeout(t);
  }, [started, active]);

  return (
    <section className="impact" ref={sectionRef} style={{ '--bg': "url('/images/impact.jpg')" }}>
      <div className="wrap">
        <div className="impact-head">
          <Reveal as="h2" variant="hm-l">
            IMPACT
            <br />
            IN NUMBERS
          </Reveal>
          <Reveal as="span" className="tag" variant="hm-r" delay={0.15}>
            <b />
            A TRACK RECORD
            <br />
            BUILT IN THE STEEL
          </Reveal>
        </div>

        <Reveal className="nums" delay={0.15}>
          {impactStats.map((s, i) => (
            <button
              type="button"
              key={s.icon}
              className={`n${i === active ? ' active' : ''}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className="ico">
                <img className="ico-w" src={`/images/impact/${s.icon}-white.png`} alt="" />
                <img className="ico-b" src={`/images/impact/${s.icon}.png`} alt="" />
              </span>
              <b>
                {Math.round(s.to * progress)}
                {s.suffix}
              </b>
              <span>
                <Lines text={s.label} />
              </span>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
