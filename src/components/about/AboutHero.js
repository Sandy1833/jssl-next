import './AboutHero.css';

export default function AboutHero() {
  return (
    <section className="ab-hero" style={{ '--bg': "url('/images/about/banner.jpg')" }}>
      <div className="wrap">
        <h1 className="banner-head">
          Two strengths.
          <br />
          One structural steel leader.
        </h1>
      </div>
    </section>
  );
}
