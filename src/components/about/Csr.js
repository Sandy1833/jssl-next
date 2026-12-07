'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { ArrowRight } from '@/components/ui/Icons';
import { csrItems } from '@/data/about';
import './Csr.css';

export default function Csr() {
  const [on, setOn] = useState(2);
  const [paused, setPaused] = useState(false);

  // auto-cycles every 3.2s; click selects (and restarts the timer); pauses on hover
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setOn((o) => (o + 1) % csrItems.length), 3200);
    return () => clearTimeout(t);
  }, [paused, on]);

  return (
    <section
      className="ab-csr"
      style={{
        '--bg':
          "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/images/about/csr-about-us.jpg')",
      }}
    >
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Corporate
          <br />
          Social Responsibility
        </Reveal>
        <Reveal as="p" className="ab-lead">
          JSW supports communities around its offices and facilities through initiatives in:
        </Reveal>

        <Reveal
          className="ab-tl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {csrItems.map((item, k) => (
            <button
              type="button"
              key={item.label}
              className={`ab-tl-i${on === k ? ' on' : ''}`}
              onClick={() => setOn(k)}
            >
              <img src={item.icon} alt="" />
              <span className="ab-tl-dot" />
              <span className="ab-tl-lab">
                <Lines text={item.label} />
              </span>
            </button>
          ))}
        </Reveal>

        <Reveal>
          <Link href="/csr" className="pill">
            VIEW CSR POLICY AND INITIATIVES{' '}
            <i>
              <ArrowRight />
            </i>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
