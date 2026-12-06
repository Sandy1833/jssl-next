'use client';

import { useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { ChevronDown, ChevronUp } from '@/components/ui/Icons';
import { testimonials } from '@/data/home';
import './Testimonials.css';

export default function Testimonials() {
  // order[0] is the front card, order[n-1] the last card in the stack
  const [order, setOrder] = useState(() => testimonials.map((_, i) => i));
  const [out, setOut] = useState(null); // card currently sliding behind the stack
  const [top, setTop] = useState(null); // card currently rising to the front
  const busy = useRef(false);

  const go = (dir) => {
    if (busy.current) return;
    busy.current = true;

    if (dir > 0) {
      // front card slides down and goes behind the stack
      const front = order[0];
      setOut(front);
      setOrder([...order.slice(1), front]);
      setTimeout(() => setOut(null), 340);
    } else {
      // back card rises up in front of the stack
      const last = order[order.length - 1];
      setTop(last);
      setOrder([last, ...order.slice(0, -1)]);
      setTimeout(() => setTop(null), 450);
    }
    setTimeout(() => {
      busy.current = false;
    }, 800);
  };

  const posOf = (i) => (out === i ? 0 : Math.min(order.indexOf(i), 3));

  return (
    <section className="testi">
      <Reveal as="h3">FROM OUR CLIENTELE</Reveal>

      <Reveal as="button" type="button" className="chev" delay={0.1} aria-label="Previous testimonial" onClick={() => go(-1)}>
        <ChevronUp />
      </Reveal>

      <Reveal className="stack" variant="hm-z" delay={0.15}>
        {testimonials.map((t, i) => (
          <div
            key={i}
            className={`tc${out === i ? ' out' : ''}${top === i ? ' top' : ''}`}
            data-pos={posOf(i)}
          >
            <p className="tq">{t.quote}</p>
            <hr className="dash" />
            <b>{t.name}</b>
            <small>{t.company}</small>
          </div>
        ))}
      </Reveal>

      <Reveal as="button" type="button" className="chev" delay={0.1} aria-label="Next testimonial" onClick={() => go(1)}>
        <ChevronDown />
      </Reveal>
    </section>
  );
}
