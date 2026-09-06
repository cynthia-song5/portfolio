import { useRef, useState } from "react";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import { projects, type Project } from "@/data/projects";
import { CATEGORY_LABELS, availableCategories, filterProjects, type Filter } from "@/lib/filter";

const filterOptions: { value: Filter; label: string }[] = [
  { value: "all", label: "all" },
  ...availableCategories(projects).map((category) => ({
    value: category as Filter,
    label: CATEGORY_LABELS[category],
  })),
];

const Work = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visible = filterProjects(projects, filter);

  const open = (project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelected(project);
  };

  const close = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <Section id="work" label="selected work" wide>
      <div role="group" aria-label="filter projects" className="mb-8 flex flex-wrap gap-2">
        {filterOptions.map((option) => {
          const active = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option.value)}
              className={`pill ${
                active ? "border-accent bg-accent text-accent-foreground hover:border-accent hover:text-accent-foreground" : ""
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <ul aria-label="projects" className="grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} onOpen={open} />
          </li>
        ))}
      </ul>

      <ProjectModal project={selected} onClose={close} />
    </Section>
  );
};

export default Work;
