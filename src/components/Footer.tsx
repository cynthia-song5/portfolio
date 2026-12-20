import { Mail } from "lucide-react";
import BrandIcon, { type Brand } from "@/components/BrandIcon";
import { site } from "@/data/site";

const links: { label: string; href: string; brand?: Brand }[] = [
  { label: "email", href: `mailto:${site.email}` },
  { label: "github", href: site.github, brand: "github" },
  { label: "linkedin", href: site.linkedin, brand: "linkedin" },
  { label: "x", href: site.x, brand: "x" },
  { label: "substack", href: site.substack, brand: "substack" },
  { label: "strava", href: site.strava, brand: "strava" },
  { label: "spotify", href: site.spotify, brand: "spotify" },
];

const Footer = () => (
  <footer className="border-t border-border">
    <div className="flex flex-col gap-4 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-end sm:justify-between">
      <p>made with love &amp; heytea</p>
      <div className="flex flex-col gap-3 sm:items-end">
        <ul aria-label="elsewhere" className="flex items-center gap-1">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-label={link.label}
                title={link.label}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                target={link.brand ? "_blank" : undefined}
                rel={link.brand ? "noopener noreferrer" : undefined}
              >
                {link.brand ? <BrandIcon name={link.brand} /> : <Mail size={16} aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
        <p>last updated {site.lastUpdated}</p>
      </div>
    </div>
  </footer>
);

export default Footer;
