import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project, trigger: HTMLElement) => void;
}

const ProjectCard = ({ project, onOpen }: ProjectCardProps) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;
  const imageClass =
    project.imageFit === "contain" ? "h-full w-full object-contain p-8" : "h-full w-full object-cover";

  const handleClick = (event: MouseEvent<HTMLElement>) => onOpen(project, event.currentTarget);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(project, event.currentTarget);
    }
  };

  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-label={`${project.title}, view details`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      whileHover={{ y: -4 }}
      className="group h-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="aspect-video bg-accent/40">
        {showImage ? (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
            className={imageClass}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-5xl font-bold text-primary/40"
          >
            {project.title.charAt(0)}
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <ul aria-label="tags" className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 2).map((tag) => (
              <li key={tag} className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
                {tag}
              </li>
            ))}
          </ul>
          <span className="ml-auto shrink-0 whitespace-nowrap text-xs text-muted-foreground">{project.date}</span>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
