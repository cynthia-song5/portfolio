import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h3 className="mb-3 text-base font-semibold text-foreground">{title}</h3>
    {children}
  </section>
);

const tagClass = "rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground";

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          data-testid="modal-backdrop"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm dark:bg-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background shadow-lift"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
          >
            <header className="relative border-b border-border px-6 py-5 md:px-8">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="close"
                className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X size={18} />
              </button>
              <ul aria-label="tags" className="mb-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag} className={tagClass}>
                    {tag}
                  </li>
                ))}
              </ul>
              <h2 id="project-modal-title" className="pr-10 text-2xl font-bold tracking-tight text-foreground">
                {project.title}
              </h2>
              <p className="mt-1 text-muted-foreground">{project.subtitle}</p>
              <p className="mt-2 text-xs text-muted-foreground">{project.date}</p>
            </header>

            <div className="space-y-8 px-6 py-6 text-sm leading-relaxed text-muted-foreground md:px-8 md:text-base">
              <Block title="my why">
                <p>{project.story}</p>
              </Block>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-muted p-4">
                  <Block title="the problem">
                    <p>{project.problem}</p>
                  </Block>
                </div>
                <div className="rounded-xl bg-muted p-4">
                  <Block title="the solution">
                    <p>{project.solution}</p>
                  </Block>
                </div>
              </div>

              <Block title="what i built">
                <ol className="space-y-2">
                  {project.achievements.map((achievement, index) => (
                    <li key={achievement} className="flex gap-3">
                      <span className="w-5 shrink-0 text-xs font-semibold text-primary">{index + 1}</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block title="impact & results">
                <p>{project.impact}</p>
              </Block>

              <Block title="what i learned">
                <p>{project.learnings}</p>
              </Block>

              <Block title="technologies & skills">
                <ul className="flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-border px-2.5 py-0.5 text-xs">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Block>

              {project.links && project.links.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="pill gap-1.5">
                        <ExternalLink size={14} />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
