import './Slider.css';

// Presentational slider: pass the object returned by useSlider().
// Items per view / gap are CSS variables, set per slider with a modifier class, e.g.
//   .ab-slider.ehs-slider { --per: 4; --gap: 26px; }
export default function Slider({ slider, className = '', id, children }) {
  return (
    <div id={id} ref={slider.rootRef} className={`ab-slider ${className}`.trim()}>
      <div className="ab-track" style={{ '--idx': slider.index }}>
        {children}
      </div>
    </div>
  );
}
