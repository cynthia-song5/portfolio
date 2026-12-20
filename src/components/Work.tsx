import { useRef, useState } from "react";
import Section from "@/components/Section";
import ProjectModal from "@/components/ProjectModal";
import { projects, type Project } from "@/data/projects";

const Work = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <Section id="work" label="projects">
      <ul aria-label="projects" className="grid grid-cols-2 gap-x-5 gap-y-7">
        {projects.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              aria-label={`${project.title}, view details`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelected(project);
              }}
              className="group block w-full rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span className="mb-2.5 block aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-muted">
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </span>
              <span className="block underline-offset-[3px] group-hover:text-primary group-hover:underline">
                {project.title}
              </span>
              <span className="block text-sm text-muted-foreground">{project.subtitle}</span>
              {project.award && <span className="mt-1 block text-[13px] leading-snug">{project.award}</span>}
            </button>
          </li>
        ))}
      </ul>

      <ProjectModal project={selected} onClose={close} />
    </Section>
  );
};

export default Work;
