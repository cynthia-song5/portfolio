import type { MouseEvent } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/data/site";

const NAV_OFFSET = 80;

const links = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "work", href: "#work" },
];

const linkClass = "text-xs md:text-sm text-muted-foreground transition-colors hover:text-foreground";

const Nav = () => {
  const scrollTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav aria-label="main" className="mx-auto flex max-w-wide items-center justify-between px-4 py-4 md:px-6">
        <a href="#top" className="shrink-0 whitespace-nowrap text-xs font-semibold text-foreground md:text-sm">
          {site.name}
        </a>
        <ul className="flex items-center gap-3 md:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => scrollTo(e, link.href)} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="flex items-center">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Nav;
