import Reveal from '@/components/ui/Reveal';
import './Strengths.css';

export default function Strengths() {
  return (
    <section className="strengths" style={{ '--bg': "url('/images/strengths.jpg')" }}>
      <div className="wrap">
        <Reveal as="h2">
          Two strengths.
          <br />
          One structural steel leader.
        </Reveal>
        <Reveal as="p" delay={0.15}>
          Established in 2009, JSW Severfield Structures Limited brings together the manufacturing strength of
          JSW Steel and the structural steel expertise of Severfield. JSSL provides integrated design,
          fabrication and erection solutions across commercial, residential, industrial, infrastructure and data
          centre projects.<br/>
          From ambitious buildings to complex industrial facilities,
discover what we bring to life.
        </Reveal>
      </div>
    </section>
  );
}
