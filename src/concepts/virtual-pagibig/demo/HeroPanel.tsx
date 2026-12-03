import stockHero from "../assets/stock-hero.jpg";

/**
 * The picture beside the content from 64rem, as on the real site: a smiling officer in front of
 * a blue wall with white lines, cut out of a free Pexels photo (credited in the footer). The
 * image is taller than any panel, so `object-cover` only scales it by the panel's width: a
 * taller page shows more wall above her, never a bigger picture.
 */
export function HeroPanel() {
  return (
    <div
      aria-hidden
      className="relative hidden min-h-[36rem] overflow-hidden rounded-panel bg-tint lg:block"
    >
      <img
        src={stockHero}
        alt=""
        className="absolute inset-0 size-full object-cover object-bottom"
      />
    </div>
  );
}
