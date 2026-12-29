// Zippy's own little icons, used instead of emojis (which look different on
// every computer). Each is drawn on a 24x24 grid: an outline in the text colour
// over flat Zippy colours (globals.css, .zi). The extension has the same set
// (zippy/zippy-icons.js): keep them in step.
//
// Colour classes: k = outline colour, filled; w = white; hl = a white highlight;
// y yellow, p pink, s sky, g green, r red, o orange, l lilac.
const ICONS = {
  coffee: (
    <>
      <path className="p" d="M4.5 9h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" />
      <path d="M15.5 10.5H17a2.5 2.5 0 0 1 0 5h-1.6" />
      <path d="M8.5 3.2c-.9 1 .9 2.1 0 3.3M12 3.2c-.9 1 .9 2.1 0 3.3" />
      <path d="M3.5 21h14" />
    </>
  ),
  tv: (
    <>
      <path d="M8.5 3l3.5 3.8L15.5 3" />
      <rect className="s" x="2.5" y="6.8" width="19" height="13" rx="3.2" />
      <path className="k" d="M10.2 10.3v6l5-3z" />
    </>
  ),
  movie: (
    <>
      <rect className="y" x="3" y="9.5" width="18" height="11" rx="2.4" />
      <path className="w" d="M3.1 9.4l-.5-2.6a1.6 1.6 0 0 1 1.3-1.9L17.6 2.5a1.6 1.6 0 0 1 1.9 1.3l.5 2.6z" />
      <path d="M7.3 4.3l2.6 3.1M11.8 3.5l2.6 3.1M16.3 2.7l2.4 2.9" />
      <path d="M8 14.2h8M8 17h5" />
    </>
  ),
  workday: (
    <>
      <path d="M9 7V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V7" />
      <rect className="o" x="2.8" y="7" width="18.4" height="13" rx="3" />
      <path d="M2.8 12.5h18.4" />
      <rect className="w" x="10.3" y="10.8" width="3.4" height="3.4" rx="1" />
    </>
  ),
  flight: (
    <>
      <path className="s" d="M21.2 12c0-.9-.7-1.6-1.6-1.6h-4.8L10.4 3H8.3l2.3 7.4H6.1L4.4 8H2.8l1 4-1 4h1.6l1.7-2.4h4.5L8.3 21h2.1l4.4-7.4h4.8c.9 0 1.6-.7 1.6-1.6z" />
    </>
  ),
  day: (
    <>
      <circle className="s" cx="12" cy="12" r="9" />
      <path className="g" d="M6.4 5c1.6.4 2.6 1.6 2.1 3-.4 1.3-2.2 1.2-2.6 2.6-.3 1.1.6 2 1.8 2.3 1.2.4 1.6 1.7 1.2 3-.3.9-.8 1.7-1.4 2.4A9 9 0 0 1 6.4 5zM15 3.5c-.6 1.3-.2 2.5 1.2 3 1.5.5 1.8 1.8 1.4 3-.4 1.3.6 2.4 2.1 2.4h1.3A9 9 0 0 0 15 3.5z" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  weekend: (
    <>
      <path className="g" d="M2.8 20L12 4l9.2 16z" />
      <path className="k" d="M9.4 20L12 14.6l2.6 5.4z" />
      <path d="M12 4l-1.3-2.2M12 4l1.3-2.2M1.8 20h20.4" />
    </>
  ),
  week: (
    <>
      <rect className="w" x="3" y="5" width="18" height="16" rx="3" />
      <path className="r" d="M3 10V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2z" />
      <path d="M8 3v4M16 3v4" />
      <circle className="k" cx="8" cy="14" r="1.1" />
      <circle className="k" cx="12" cy="14" r="1.1" />
      <circle className="k" cx="16" cy="14" r="1.1" />
      <circle className="k" cx="8" cy="17.5" r="1.1" />
      <circle className="k" cx="12" cy="17.5" r="1.1" />
    </>
  ),
  hand: (
    <path
      className="p"
      d="M8.5 11V5.8a1.6 1.6 0 0 1 3.2 0V10.5V4.3a1.6 1.6 0 0 1 3.2 0v6.2V5.8a1.6 1.6 0 0 1 3.2 0v8.4c0 4-2.6 6.8-6.3 6.8-2.2 0-3.7-.9-5-2.7l-2.7-3.8a1.6 1.6 0 0 1 2.4-2.1z"
    />
  ),
  keyboard: (
    <>
      <rect className="l" x="2" y="5.5" width="20" height="13" rx="3" />
      <path d="M6 9.6h.01M10 9.6h.01M14 9.6h.01M18 9.6h.01M6 14.4h.01M18 14.4h.01M10 14.4h4" />
    </>
  ),
  lock: (
    <>
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <rect className="y" x="4.8" y="10.5" width="14.4" height="10.2" rx="2.8" />
      <circle className="k" cx="12" cy="15" r="1.4" />
      <path d="M12 15.8v2" />
    </>
  ),
  laptop: (
    <>
      <rect className="s" x="4.5" y="4.5" width="15" height="10.5" rx="1.8" />
      <path className="w" d="M2.2 18.8h19.6L20 15H4z" />
    </>
  ),
  person: (
    <>
      <circle className="p" cx="12" cy="8" r="3.9" />
      <path className="p" d="M4.2 20.6a7.8 7.8 0 0 1 15.6 0z" />
    </>
  ),
  shield: (
    <>
      <path className="l" d="M12 2.8l7.5 3v5.6c0 4.7-3.2 8.6-7.5 9.9-4.3-1.3-7.5-5.2-7.5-9.9V5.8z" />
      <path d="M8.6 12.2l2.4 2.4 4.4-4.6" />
    </>
  ),
  feather: (
    <>
      <path className="s" d="M19.8 4.2c.6 7-4.4 12.6-11.4 13 0-7 4.4-12.4 11.4-13z" />
      <path d="M4.5 20.5l11-11.2" />
    </>
  ),
  link: (
    <>
      <path d="M10.2 13.8a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.1 1.1" />
      <path d="M13.8 10.2a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.1-1.1" />
    </>
  ),
  sunglasses: (
    <>
      <path d="M2 9.6h20" />
      <path className="k" d="M3 9.6h7.6v2.2a3.4 3.4 0 0 1-3.4 3.4H6.4A3.4 3.4 0 0 1 3 11.8zM13.4 9.6H21v2.2a3.4 3.4 0 0 1-3.4 3.4h-.8a3.4 3.4 0 0 1-3.4-3.4z" />
      <path className="hl" d="M5.2 11.3l1.6-.9M15.6 11.3l1.6-.9" />
    </>
  ),
  bug: (
    <>
      <path d="M8.6 6.2L7 4.2M15.4 6.2L17 4.2M6.8 12H3.8M6.8 16.2H4.2M17.2 12h3M17.2 16.2h2.6" />
      <path className="k" d="M8.6 8.4a3.4 3.4 0 0 1 6.8 0z" />
      <ellipse className="r" cx="12" cy="14.2" rx="5.4" ry="6.2" />
      <path d="M12 8.2v12" />
      <circle className="k" cx="9.4" cy="12.6" r=".9" />
      <circle className="k" cx="14.6" cy="15.6" r=".9" />
    </>
  ),
  bulb: (
    <>
      <path className="y" d="M12 2.8a6.2 6.2 0 0 0-3.6 11.2c.5.4.7.9.7 1.4V17h5.8v-1.6c0-.5.2-1 .7-1.4A6.2 6.2 0 0 0 12 2.8z" />
      <path d="M9.4 20.6h5.2" />
      <path d="M10.5 11.5l1.5 1.5 1.5-1.5" />
    </>
  ),
  speech: (
    <>
      <path className="s" d="M3.8 6.6A2.6 2.6 0 0 1 6.4 4h11.2a2.6 2.6 0 0 1 2.6 2.6v8a2.6 2.6 0 0 1-2.6 2.6H10l-4.6 3.6v-3.6a2.6 2.6 0 0 1-1.6-2.6z" />
      <circle className="k" cx="8.4" cy="10.6" r="1.1" />
      <circle className="k" cx="12" cy="10.6" r="1.1" />
      <circle className="k" cx="15.6" cy="10.6" r="1.1" />
    </>
  ),
  heart: (
    <>
      <path className="y" d="M12 20.2S3.8 15.3 3.8 9.4A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8.2 2.6c0 5.9-8.2 10.8-8.2 10.8z" />
    </>
  ),
};

// <Icon name="movie" />: 1em square, so it takes the size of the text around it.
export default function Icon({ name, className }) {
  return (
    <svg className={className ? `zi ${className}` : "zi"} viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
