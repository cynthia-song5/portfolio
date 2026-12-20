import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "@/components/Section";
import { experience, type Experience as Entry } from "@/data/experience";

interface ExperienceRowProps {
  entry: Entry;
}

const rowClass = "flex flex-wrap justify-between gap-x-4 py-0.5 text-left";

export const ExperienceRow = ({ entry }: ExperienceRowProps) => {
  const [open, setOpen] = useState(false);
  const expandable = entry.bullets.length > 0;
  const panelId = `${entry.id}-details`;

  const title = (
    <span>
      {entry.company}
      <span className="text-muted-foreground">, {entry.role}</span>
      {entry.note && <span className="text-muted-foreground"> ({entry.note})</span>}
    </span>
  );
  const period = <span className="whitespace-nowrap pl-[22px] text-sm leading-[1.65rem] text-muted-foreground">{entry.period}</span>;

  return (
    <li>
      {expandable ? (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className={`${rowClass} w-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`}
        >
          <span className="flex gap-2.5">
            <span
              aria-hidden="true"
              className={`inline-block w-3 text-center text-muted-foreground transition-transform duration-150 ${open ? "rotate-45" : ""}`}
            >
              +
            </span>
            {title}
          </span>
          {period}
        </button>
      ) : (
        <div className={rowClass}>
          <span className="pl-[22px]">{title}</span>
          {period}
        </div>
      )}
      <AnimatePresence initial={false}>
        {expandable && open && (
          <motion.ul
            id={panelId}
            className="ml-[22px] list-disc overflow-hidden pl-[18px] text-sm leading-relaxed text-muted-foreground"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {entry.bullets.map((bullet) => (
              <li key={bullet} className="mt-1 first:mt-1.5 last:mb-2.5">
                {bullet}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

const Experience = () => (
  <Section id="experience" label="experience" hint="click to expand">
    <ul aria-label="experience" className="flex flex-col gap-2">
      {experience.map((entry) => (
        <ExperienceRow key={entry.id} entry={entry} />
      ))}
    </ul>
  </Section>
);

export default Experience;
