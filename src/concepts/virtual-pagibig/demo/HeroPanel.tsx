import stockHeroMask from "../assets/stock-hero-mask.png";
import stockHero from "../assets/stock-hero.jpg";

/**
 * The picture beside the content from 64rem, as on the real site: a smiling officer in front of
 * a blue wall with white lines. She is cut out of a free Pexels photo (credited in the footer).
 * Nothing here scales with the page's height: the wall's gradient runs left to right, and the
 * lines and the officer keep one size at the bottom, so a taller page shows more wall above.
 */
export function HeroPanel() {
  return (
    <div
      aria-hidden
      className="relative hidden min-h-[36rem] overflow-hidden rounded-panel bg-linear-to-r from-tint via-[#9fb7e8] to-[#4f74c4] lg:block"
    >
      <svg
        viewBox="0 0 600 576"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[36rem] w-full"
      >
        <g fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-on-action/70">
          <polyline points="-10,250 70,185 150,262 250,212 330,128 410,222 485,158 610,238" />
          <polyline points="70,185 250,212 150,262" />
          <polyline points="330,128 485,158 410,222" />
          <polyline points="250,212 410,222" />
        </g>
      </svg>
      {/* A JPEG and a separate outline mask: smaller than a transparent PNG, and every browser
          reads it (Chrome drew macOS's transparent AVIF as empty). */}
      <img
        src={stockHero}
        alt=""
        style={{ maskImage: `url(${stockHeroMask})` }}
        className="absolute right-[8%] bottom-0 h-[34rem] w-auto mask-size-[100%_100%] mask-no-repeat"
      />
    </div>
  );
}
