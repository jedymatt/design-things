// The real site's hero photo is the agency's and stays out of git. Drop one in
// src/concepts/virtual-pagibig/assets/ as hero.jpg, .jpeg, .png or .webp to use it.
const heroPhoto = Object.values(
  import.meta.glob<string>("../assets/hero.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

/** The picture beside the content from 64rem, as on the real site. Plain navy without a photo. */
export function HeroPanel() {
  return (
    <div
      aria-hidden
      className="hidden min-h-[32rem] overflow-hidden rounded-panel bg-action lg:block"
    >
      {heroPhoto && <img src={heroPhoto} alt="" className="size-full object-cover" />}
    </div>
  );
}
