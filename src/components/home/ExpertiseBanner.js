'use client';

import { useEffect, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { expertiseTags } from '@/data/home';
import './ExpertiseBanner.css';

export default function ExpertiseBanner() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // rotate the tag every 3.5s with a short fade
  useEffect(() => {
    let swap;
    const interval = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % expertiseTags.length);
        setVisible(true);
      }, 400);
    }, 3500);
    return () => {
      clearInterval(interval);
      clearTimeout(swap);
    };
  }, []);

  return (
    <section className="expertise" style={{ '--bg': "url('/images/expertise.jpg')" }}>
      <div className="wrap">
        <Reveal as="h2" variant="hm-l">
          OUR
          <br />
          EXPERTISE
        </Reveal>
        <Reveal as="span" className="tag" variant="hm-r" delay={0.15}>
          <span className="tag-text" style={{ opacity: visible ? 1 : 0 }}>
            {expertiseTags[index]}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
