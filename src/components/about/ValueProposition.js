'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import Slider from '@/components/ui/Slider';
import { ArrowLeft, ArrowRight } from '@/components/ui/Icons';
import useSlider from '@/hooks/useSlider';
import { valueProps } from '@/data/about';
import './ValueProposition.css';

export default function ValueProposition() {
  const last = valueProps.length - 1;
  const [active, setActive] = useState(1);

  // the highlighted panel follows the slide position, and also hover / click
  const slider = useSlider(valueProps.length, (i) => setActive(Math.min(i + 1, last)));

  return (
    <section className="ab-vp">
      <div className="wrap">
        <div className="ab-vp-head">
          <Reveal as="h2" className="ab-h2">
            Value
            <br />
            Proposition
          </Reveal>
          <Reveal as="p" className="ab-vp-desc" delay={0.15}>
            The advantages that set us apart and create greater value for our customers.
          </Reveal>
        </div>
        <div className="ab-arrows">
          <button type="button" className="circ" aria-label="Previous" disabled={!slider.canPrev} onClick={() => slider.go(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" className="circ" aria-label="Next" disabled={!slider.canNext} onClick={() => slider.go(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>

      <Slider slider={slider} id="vp">
        {valueProps.map((v, k) => (
          <article
            key={v.title}
            className={`vp-item${active === k ? ' active' : ''}`}
            onMouseEnter={() => setActive(k)}
            onClick={() => setActive(k)}
          >
            <img src={v.image} alt="" />
            <h4>{v.title}</h4>
          </article>
        ))}
      </Slider>
    </section>
  );
}
