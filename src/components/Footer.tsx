import { site } from "@/data/site";

const Footer = () => (
  <footer className="mt-16 border-t border-border">
    <div className="mx-auto flex max-w-wide flex-col gap-2 px-6 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>made with love &amp; diet coke</p>
      <p>last updated {site.lastUpdated}</p>
    </div>
  </footer>
);

export default Footer;
