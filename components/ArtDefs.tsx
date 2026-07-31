/**
 * Shared SVG gradients + blur used by every art panel.
 * The stops carry classes (s1/s2/s3, l1/l2) so globals.css can retheme
 * them from CSS variables — that's what makes the artwork follow dark mode.
 */
export default function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="a1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="s1" />
          <stop offset=".55" className="s2" />
          <stop offset="1" className="s3" />
        </linearGradient>
        <linearGradient id="a2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="s1" />
          <stop offset=".6" className="s2" />
          <stop offset="1" className="s3" />
        </linearGradient>
        <radialGradient id="a3" cx=".3" cy=".25" r=".9">
          <stop offset="0" className="s1" />
          <stop offset=".6" className="s2" />
          <stop offset="1" className="s3" />
        </radialGradient>
        <linearGradient id="ln" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="l1" stopOpacity=".85" />
          <stop offset="1" className="l2" stopOpacity=".8" />
        </linearGradient>
        <filter id="sf">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
    </svg>
  );
}
