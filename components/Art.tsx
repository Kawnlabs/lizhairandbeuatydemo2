/**
 * Placeholder artwork. Muted duotone + one line study, themed via CSS vars.
 * A real photo dropped into <Frame src> covers this automatically.
 */
type Variant = "hero" | "portrait" | "square" | "tallA" | "tallB" | "wideA" | "wideB" | "wideC";

export default function Art({ variant, label }: { variant: Variant; label?: string }) {
  const common = { className: "art", preserveAspectRatio: "xMidYMid slice", "aria-label": label } as const;

  switch (variant) {
    case "hero":
      return (
        <svg {...common} viewBox="0 0 800 1000">
          <rect width="800" height="1000" fill="url(#a3)" />
          <ellipse cx="250" cy="300" rx="260" ry="300" className="hi" opacity=".55" filter="url(#sf)" />
          <ellipse cx="620" cy="760" rx="230" ry="240" className="lo" opacity=".5" filter="url(#sf)" />
          <g fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8">
            <path d="M140 470c110-130 250-190 400-150" />
            <path d="M170 520c100-115 230-168 370-136" />
          </g>
          <circle cx="560" cy="392" r="7" className="dA" />
        </svg>
      );
    case "portrait":
      return (
        <svg {...common} viewBox="0 0 800 960">
          <rect width="800" height="960" fill="url(#a1)" />
          <ellipse cx="560" cy="240" rx="270" ry="250" className="hi" opacity=".6" filter="url(#sf)" />
          <ellipse cx="220" cy="740" rx="240" ry="230" className="lo" opacity=".55" filter="url(#sf)" />
          <g fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".75">
            <path d="M180 620c90-150 250-230 430-200" />
            <path d="M230 300c70 60 90 140 60 230" />
          </g>
          <circle cx="290" cy="530" r="6" className="dB" />
        </svg>
      );
    case "square":
      return (
        <svg {...common} viewBox="0 0 600 600">
          <rect width="600" height="600" fill="url(#a2)" />
          <ellipse cx="200" cy="180" rx="200" ry="180" className="hi" opacity=".6" filter="url(#sf)" />
          <path d="M140 400c60-90 200-140 330-100" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
          <circle cx="410" cy="270" r="6" className="dA" />
        </svg>
      );
    case "tallA":
      return (
        <svg {...common} viewBox="0 0 400 500">
          <rect width="400" height="500" fill="url(#a1)" />
          <ellipse cx="120" cy="140" rx="180" ry="160" className="hi" opacity=".6" filter="url(#sf)" />
          <ellipse cx="320" cy="410" rx="170" ry="150" className="lo" opacity=".55" filter="url(#sf)" />
          <path d="M70 300c70-90 190-130 290-100" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
        </svg>
      );
    case "tallB":
      return (
        <svg {...common} viewBox="0 0 400 500">
          <rect width="400" height="500" fill="url(#a2)" />
          <ellipse cx="300" cy="160" rx="180" ry="170" className="hi" opacity=".55" filter="url(#sf)" />
          <ellipse cx="110" cy="420" rx="160" ry="150" className="lo" opacity=".5" filter="url(#sf)" />
          <path d="M80 280c80-80 200-110 300-70" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
          <circle cx="290" cy="240" r="6" className="dA" />
        </svg>
      );
    case "wideA":
      return (
        <svg {...common} viewBox="0 0 400 500">
          <rect width="400" height="500" fill="url(#a2)" />
          <ellipse cx="290" cy="140" rx="160" ry="150" className="hi" opacity=".6" filter="url(#sf)" />
          <path d="M60 340c70-70 190-100 290-70" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
          <circle cx="130" cy="180" r="5" className="dB" />
        </svg>
      );
    case "wideB":
      return (
        <svg {...common} viewBox="0 0 400 500">
          <rect width="400" height="500" fill="url(#a3)" />
          <ellipse cx="100" cy="360" rx="170" ry="150" className="lo" opacity=".5" filter="url(#sf)" />
          <path d="M70 190c80-60 190-60 270 10" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
        </svg>
      );
    case "wideC":
      return (
        <svg {...common} viewBox="0 0 400 500">
          <rect width="400" height="500" fill="url(#a1)" />
          <ellipse cx="200" cy="150" rx="180" ry="140" className="hi" opacity=".55" filter="url(#sf)" />
          <path d="M70 350c70-80 200-110 290-60" fill="none" stroke="url(#ln)" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
          <circle cx="150" cy="180" r="5" className="dB" />
        </svg>
      );
  }
}

/** Small square tiles for the footer Instagram grid. */
export function InstaArt({ tint, cx, cy, r }: { tint: "i1" | "i2" | "i3"; cx: number; cy: number; r: number }) {
  return (
    <svg className="art" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="200" className={tint} opacity=".5" />
      <circle cx={cx} cy={cy} r={r} className="ihi" opacity=".32" />
    </svg>
  );
}
