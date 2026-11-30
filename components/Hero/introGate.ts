// The hero copy is hidden from the first frame and revealed by useHeroIntro,
// so it never flashes visible, hides, then animates in once JS arrives.
// The photo is never hidden: it is the LCP element and paints immediately.
export const HERO_INTRO_PENDING = "hero-intro-pending";
const FAILSAFE_MS = 4000;

// Inline, before <body> content is parsed. Skipped for reduced motion, and a
// failsafe reveals the copy if the JS bundle never runs.
export const HERO_INTRO_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("${HERO_INTRO_PENDING}");setTimeout(function(){d.classList.remove("${HERO_INTRO_PENDING}")},${FAILSAFE_MS})}}catch(e){}`;

let decided: boolean | null = null;

// Whether the intro should play. Decided once per page load so a re-run
// (Strict Mode, re-mount) doesn't hide copy that is already on screen.
// False if the failsafe already revealed the copy.
export const shouldPlayHeroIntro = () => {
  if (decided === null) {
    decided = document.documentElement.classList.contains(HERO_INTRO_PENDING);
  }
  return decided;
};

export const releaseHeroIntro = () => {
  document.documentElement.classList.remove(HERO_INTRO_PENDING);
};
