import { motion } from "framer-motion";
import { site } from "@/data/site";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const recruiterLinks = [
  { label: "email", href: `mailto:${site.email}`, external: false },
  { label: "github", href: site.github, external: true },
  { label: "linkedin", href: site.linkedin, external: true },
];

const Hero = () => (
  <section className="mx-auto max-w-content px-6 pb-16 pt-28 text-center md:pb-24 md:pt-40">
    <motion.h1
      {...fadeUp(0)}
      className="text-[clamp(2.75rem,7vw,4.5rem)] font-bold leading-none tracking-tight text-foreground"
    >
      {site.name}
    </motion.h1>

    <motion.ul {...fadeUp(0.1)} aria-label="roles" className="mt-6 flex flex-wrap justify-center gap-2">
      {site.roles.map((role) => (
        <li key={role} className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
          {role}
        </li>
      ))}
    </motion.ul>

    <motion.p {...fadeUp(0.2)} className="mx-auto mt-8 max-w-2xl space-y-2 text-lg leading-relaxed text-foreground">
      {site.tagline.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </motion.p>

    <motion.p {...fadeUp(0.3)} className="mt-4 text-base text-muted-foreground">
      currently building at{" "}
      <a
        href={site.currently.link}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-border text-foreground transition-colors hover:border-foreground"
      >
        {site.currently.text}
      </a>{" "}
      & studying {site.school}
    </motion.p>

    <motion.ul {...fadeUp(0.4)} aria-label="links" className="mt-10 flex flex-wrap justify-center gap-2">
      {recruiterLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="pill"
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            {link.label}
          </a>
        </li>
      ))}
    </motion.ul>
  </section>
);

export default Hero;
