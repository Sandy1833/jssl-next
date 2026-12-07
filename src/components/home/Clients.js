import Reveal from '@/components/ui/Reveal';
import './Clients.css';

// Replace these text logos with <img> tags when you have the real logo files.
function LogoGroup({ hidden = false }) {
  return (
    <div className="mgroup" aria-hidden={hidden || undefined}>
      <div className="lg godrej">
        <i>Godrej</i>
        <small>| PROPERTIES</small>
      </div>
      <div className="lg india">
        <i>Indiabulls</i>
        <small>REAL ESTATE</small>
      </div>
      <div className="lg pg">P&amp;G</div>
      <div className="lg siemens">SIEMENS</div>
    </div>
  );
}

export default function Clients() {
  return (
    <section className="clients" style={{ '--bg': "url('/images/our-esteemed-clients.jpg')" }}>
      <div className="wrap">
        <Reveal as="h3">OUR ESTEEMED CLIENTS</Reveal>
        <Reveal className="marquee" variant="hm-z" delay={0.15}>
          <div className="mtrack">
            <LogoGroup />
            {/* duplicate group = seamless infinite loop */}
            <LogoGroup hidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
