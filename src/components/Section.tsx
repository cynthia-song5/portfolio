import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}

const Section = ({ id, label, hint, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-label`} className="flex flex-col gap-3.5">
    <h2 id={`${id}-label`} className="section-label">
      {label}
      {hint && <span className="ml-1.5 font-normal">({hint})</span>}
    </h2>
    {children}
  </section>
);

export default Section;
