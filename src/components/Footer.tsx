import { site } from "@/data/site";

const Footer = () => (
  <footer className="mx-auto max-w-content px-6 pb-12 pt-4">
    <p className="text-xs text-muted-foreground">last updated {site.lastUpdated}</p>
  </footer>
);

export default Footer;
