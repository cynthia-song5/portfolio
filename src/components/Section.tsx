import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  label: string;
  wide?: boolean;
  children: ReactNode;
}

const Section = ({ id, label, wide = false, children }: SectionProps) => (
  <motion.section
    id={id}
    aria-labelledby={`${id}-label`}
    className={`mx-auto px-6 py-20 md:py-28 ${wide ? "max-w-wide" : "max-w-content"}`}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    <h2 id={`${id}-label`} className="section-label mb-8">{label}</h2>
    {children}
  </motion.section>
);

export default Section;
