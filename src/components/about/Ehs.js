'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import Slider from '@/components/ui/Slider';
import Lines from '@/components/ui/Lines';
import { ArrowRight } from '@/components/ui/Icons';
import useSlider from '@/hooks/useSlider';
import { ehsItems } from '@/data/about';
import './Ehs.css';

export default function Ehs() {
  // 4 cards on desktop; swipe / drag to move on tablet and mobile
  const slider = useSlider(ehsItems.length);

  return (
    <section className="ab-ehs">
      <div className="wrap">
        <div className="ab-ehs-head">
          <div>
            <Reveal as="h2" className="ab-h2">
              Environment, Health
              <br />
              and Safety
            </Reveal>
            <Reveal as="p" className="ab-teal">
              Recognition across safety, people and projects.
            </Reveal>
            <Reveal as="p" className="ab-lead dark">
              JSW supports communities around its offices and facilities through initiatives in:
            </Reveal>
          </div>
        </div>

        <Slider slider={slider} id="ehs" className="ehs-slider">
          {ehsItems.map((item) => (
            <article className="ehs-card" key={item.icon}>
              <img src={item.icon} alt="" />
              <h4>
                <Lines text={item.title} />
              </h4>
            </article>
          ))}
        </Slider>

        <p className="ab-goal">
          Our goal is to protect our people, prevent incidents and reduce the environmental impact of our work.
        </p>
        <Link href="/ehs" className="pill dark">
          VIEW EHS POLICY{' '}
          <i>
            <ArrowRight />
          </i>
        </Link>
      </div>
    </section>
  );
}
