import { useEffect, useState } from "react";
import { site } from "@/data/site";

export const CURRENTLY_MS = 2800;

const links = [
  { label: "email", href: `mailto:${site.email}` },
  { label: "github", href: site.github },
  { label: "linkedin", href: site.linkedin },
];

const Currently = () => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % site.currently.length);

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      if (!query?.matches) timer = window.setInterval(next, CURRENTLY_MS);
    };
    update();
    query?.addEventListener("change", update);
    return () => {
      window.clearInterval(timer);
      query?.removeEventListener("change", update);
    };
  }, []);

  return (
    <p className="text-sm text-muted-foreground">
      currently:{" "}
      <button
        type="button"
        onClick={next}
        aria-label="show another"
        className="rounded-sm border-b border-dashed border-muted-foreground text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {site.currently[index]}
      </button>
    </p>
  );
};

const Intro = () => (
  <>
    <header className="flex flex-col gap-1.5">
      <h1 className="text-[22px] font-semibold leading-snug tracking-[-0.01em]">
        {site.name}, <span className="ml-0.5 font-normal text-muted-foreground">{site.chineseName}</span>
      </h1>
      <p className="text-muted-foreground">{site.tagline}</p>
      <svg width="180" height="28" viewBox="0 -1 180 28" fill="none" aria-hidden="true" className="mt-0.5">
        <path
          className="tagline-thread"
          pathLength={1}
          d="M2 16 C 14 8, 30 24, 48 15 S 74 12, 86 15 c 10 1, 19 -9, 14 -13 c -4 -3, -11 3, -9 9 c 2 6, 12 6, 22 1 C 126 6, 140 9, 150 13 S 170 17, 178 10"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <nav aria-label="links" className="mt-1.5 flex flex-wrap gap-4 text-sm">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="link">
            {link.label}
          </a>
        ))}
      </nav>
    </header>

    <section aria-label="about" className="flex flex-col gap-[18px]">
      <p>
        Hi, I'm Cynthia! Creating has been a central thread through my life, from still life paintings to ESL
        lessons. Lately, my medium of choice has been building software &amp; crafting thoughts into{" "}
        <a href={site.substack} className="link">
          prose
        </a>
        .
      </p>
      <p>
        I've gotten to work on projects and with teams dear to my heart. Most recently, that's been AWS and
        Klaviyo, where I shipped customer-facing projects, explored agentic workflows, and chatted with very cool
        people.
      </p>
      <p>
        Back at school, I study computer science and business through{" "}
        <a href={site.ibe} className="link">
          IBE
        </a>
        , organize hackathons for our AI club, and have visited cities for the first time through hackathons.
      </p>
      <p>
        Endlessly hungry to grow and pulled toward impact and community, I'd love to connect if you're working on
        problems that matter with a fun team :)
      </p>
      <Currently />
    </section>
  </>
);

export default Intro;
