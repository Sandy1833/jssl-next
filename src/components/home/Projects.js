'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from '@/components/ui/Icons';
import { projects } from '@/data/home';
import './Projects.css';

export default function Projects() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(2);

  // 2 cards per view on desktop, 1 on tablet / mobile
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setPerView(mq.matches ? 1 : 2);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const maxIndex = Math.max(0, projects.length - perView);
  const current = Math.min(index, maxIndex);
  const move = (dir) => setIndex(Math.min(Math.max(current + dir, 0), maxIndex));

  const atStart = current === 0;
  const atEnd = current === maxIndex;

  return (
    <section className="projects">
      <div className="wrap">
        <Reveal className="proj-head">
          <h3>
            STRUCTURES SHAPED
            <br />
            BY PRECISION
          </h3>
          <div className="mini-arrows">
            <button type="button" className="circ" aria-label="Previous" disabled={atStart} onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" className="circ" aria-label="Next" disabled={atEnd} onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </Reveal>

        <Reveal className="carousel" delay={0.12}>
          <button type="button" className="side prev" aria-label="Previous" disabled={atStart} onClick={() => move(-1)}>
            <ChevronLeft />
          </button>

          <div className="viewport">
            <div className="track" style={{ '--idx': current }}>
              {projects.map((p) => (
                <article className="card" key={p.title}>
                  <Link href={p.href} className="img" style={{ '--bg': `url('${p.image}')` }}>
                    <h4>
                      <Lines text={p.title} />
                    </h4>
                    <i className="go">
                      <ArrowRight />
                    </i>
                  </Link>
                  <p>{p.description}</p>
                  <Link href={p.href} className="more">
                    EXPLORE THE PROJECT
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <button type="button" className="side next" aria-label="Next" disabled={atEnd} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
