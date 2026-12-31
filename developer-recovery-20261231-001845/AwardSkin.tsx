import { Fraunces } from "next/font/google";

const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"] });

const css = `
main:not(#_) .font-serif { font-family: ${display.style.fontFamily}, Georgia, serif; }
main:not(#_) h1, main:not(#_) h2 { text-wrap: balance; }

/* Hero: oversized, staggered headline */
main:not(#_) h1 { font-size: clamp(3.2rem, 13vw, 10.5rem); line-height: .86; }
main:not(#_) h1 > span { padding-bottom: .06em; }
main:not(#_) > section:first-of-type {
  background: radial-gradient(60% 55% at 85% 30%, rgb(247 201 40 / .22), transparent 70%);
}
@media (min-width: 1024px) {
  main:not(#_) h1 > span:nth-child(2) { padding-left: .9em; }
  main:not(#_) h1 > span:nth-child(3) { padding-left: .35em; }
  main:not(#_) .sotd-card-stage { rotate: 3deg; transition: rotate .6s cubic-bezier(.16,1,.3,1); }
  main:not(#_) .sotd-card-stage:hover { rotate: 0deg; }

  /* Section titles stay pinned while content scrolls */
  main:not(#_) section[aria-labelledby] > div > div:first-child { position: sticky; top: 2rem; align-self: start; }
}

/* Bigger editorial rhythm */
main:not(#_) section[aria-labelledby] > div { padding-top: clamp(3.5rem, 9vw, 9rem); padding-bottom: clamp(3.5rem, 9vw, 9rem); }
main:not(#_) section[aria-labelledby] h2 { font-size: clamp(2.4rem, 6vw, 5.2rem); }
main:not(#_) [aria-labelledby="who-we-are-heading"] p:first-child { font-size: clamp(1.6rem, 4.2vw, 3.4rem); line-height: 1.14; }

/* Departments: dark chapter with row fill on hover */
main:not(#_) #departments { background: #20211f; color: #FAF7EF; }
main:not(#_) #departments :is(h2, h3, p, ol span) { color: inherit; }
main:not(#_) #departments h2 span { color: #F7C928; }
main:not(#_) #departments :is(ol, li) { border-color: rgb(250 247 239 / .18); }
main:not(#_) #departments li { position: relative; isolation: isolate; padding: 1.6rem .75rem; }
main:not(#_) #departments li::before {
  content: ""; position: absolute; inset: 0; z-index: -1; background: #800020;
  transform: scaleY(0); transform-origin: bottom; transition: transform .5s cubic-bezier(.76,0,.24,1);
}
main:not(#_) #departments li:hover::before { transform: scaleY(1); }
main:not(#_) #departments h3 { font-size: clamp(1.15rem, 2.4vw, 1.9rem); }

/* Capabilities: large serif letters */
main:not(#_) [aria-labelledby="what-we-do-heading"] .grid > span {
  font: italic 400 clamp(2rem, 4vw, 3.5rem)/1 ${display.style.fontFamily}, serif; color: #800020;
}
main:not(#_) [aria-labelledby="what-we-do-heading"] h3 { font-size: 1.25rem; }

/* Mission, vision, values */
main:not(#_) [aria-labelledby="mvv-heading"] dl > div { padding-block: .75rem; }
main:not(#_) [aria-labelledby="mvv-heading"] dd { font-size: clamp(1.15rem, 2.4vw, 1.9rem); line-height: 1.3; }

/* Process: staircase */
@media (min-width: 1024px) {
  main:not(#_) [aria-labelledby="how-we-work-heading"] li:nth-child(2) { margin-top: 3rem; }
  main:not(#_) [aria-labelledby="how-we-work-heading"] li:nth-child(3) { margin-top: 6rem; }
  main:not(#_) [aria-labelledby="how-we-work-heading"] li:nth-child(4) { margin-top: 9rem; }
}
main:not(#_) [aria-labelledby="how-we-work-heading"] li > span { font-size: 2.5rem; font-weight: 400; }

/* Featured project: poster-sized */
main:not(#_) #projects a { min-height: clamp(14rem, 28vw, 22rem); align-items: flex-end; border-radius: 1.5rem; }
main:not(#_) #projects a > div > div > span:last-child { font-size: clamp(1.8rem, 4vw, 3.5rem); line-height: 1; }

/* Marquee and footer */
main:not(#_) .sotd-marquee { background: #F7C928; }
main:not(#_) .sotd-marquee-track { color: #20211f; font-size: clamp(1.4rem, 3vw, 2.4rem); }
main:not(#_) footer h2 { font-size: clamp(3rem, 11vw, 9.5rem); }
main:not(#_) footer h2 span { color: #F7C928; }
main:not(#_) footer > div > div:first-child { flex-direction: column; align-items: flex-start; }

/* Stop CSS transitions fighting the magnetic buttons */
main:not(#_) :is(a[href="#contact"], footer a) { transition-property: color, background-color, box-shadow; translate: none; }

@media (prefers-reduced-motion: reduce) {
  main:not(#_) *, main:not(#_) *::before { transition: none !important; }
}
`;

export default function AwardSkin() {
  return <style>{css}</style>;
}
