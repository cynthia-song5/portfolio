import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "@/components/Section";
import { experience, type Experience as Entry } from "@/data/experience";

interface ExperienceRowProps {
  entry: Entry;
}

export const ExperienceRow = ({ entry }: ExperienceRowProps) => {
  const [open, setOpen] = useState(false);
  const expandable = entry.bullets.length > 0;
  const panelId = `${entry.id}-details`;

  const header = (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4 text-left">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-foreground">{entry.role}</span>
          {entry.current && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-medium text-accent-foreground">
              current
            </span>
          )}
        </div>
        <div className="mt-0.5 text-sm text-muted-foreground">{entry.company}</div>
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="whitespace-nowrap">{entry.period}</span>
        {expandable && (
          <span
            aria-hidden="true"
            className={`inline-block transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            ↓
          </span>
        )}
      </div>
    </div>
  );

  return (
    <li className="border-t border-border py-5">
      {expandable ? (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="w-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
        >
          {header}
        </button>
      ) : (
        header
      )}
      <AnimatePresence initial={false}>
        {expandable && open && (
          <motion.ul
            id={panelId}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="relative mt-2 pl-5 text-sm leading-relaxed text-muted-foreground first:mt-3"
              >
                <span aria-hidden="true" className="absolute left-0">
                  ↳
                </span>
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
  <Section id="experience" label="experience">
    <ul className="border-b border-border">
      {experience.map((entry) => (
        <ExperienceRow key={entry.id} entry={entry} />
      ))}
    </ul>
  </Section>
);

export default Experience;
