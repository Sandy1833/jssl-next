// Small inline SVG icons. Stroke / size come from CSS (see globals.css `svg` rule).

function Svg({ children }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

export const ArrowRight = () => (
  <Svg>
    <path d="M10 7l5 5-5 5M7 12h8" />
  </Svg>
);
export const ArrowLeft = () => (
  <Svg>
    <path d="M14 7l-5 5 5 5M9 12h8" />
  </Svg>
);
export const ChevronLeft = () => (
  <Svg>
    <path d="M15 4l-8 8 8 8" />
  </Svg>
);
export const ChevronRight = () => (
  <Svg>
    <path d="M9 4l8 8-8 8" />
  </Svg>
);
export const ChevronUp = () => (
  <Svg>
    <path d="M3 16l9-9 9 9" />
  </Svg>
);
export const ChevronDown = () => (
  <Svg>
    <path d="M3 8l9 9 9-9" />
  </Svg>
);
// small caret used in the menu dropdown
export const Caret = () => (
  <Svg>
    <path d="M6 9l6 6 6-6" />
  </Svg>
);
// pill button arrow
export const PillArrow = () => (
  <Svg>
    <path d="M10 7l5 5-5 5" />
  </Svg>
);

export const Facebook = () => (
  <Svg>
    <path d="M14 8h3V4h-3c-3 0-4 2-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </Svg>
);
export const Instagram = () => (
  <Svg>
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="17" cy="7" r=".6" />
  </Svg>
);
export const LinkedIn = () => (
  <Svg>
    <path d="M6 10v8M6 6v.5M10 18v-8M10 13c0-4 7-4 7 0v5" />
  </Svg>
);
export const XIcon = () => (
  <Svg>
    <path d="M5 5l14 14M19 5L5 19" />
  </Svg>
);

export const Download = () => (
  <Svg>
    <path d="M12 4v16M5 13l7 7 7-7M3 24h18" />
  </Svg>
);
