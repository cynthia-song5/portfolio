import { describe, it, expect } from "vitest";
import type { Project } from "@/data/projects";
import { availableCategories, filterProjects, CATEGORY_LABELS } from "./filter";

const make = (id: string, category: string[]): Project => ({
  id,
  title: id,
  subtitle: "",
  tags: [],
  date: "",
  description: "",
  story: "",
  problem: "",
  solution: "",
  achievements: [],
  impact: "",
  learnings: "",
  skills: [],
  category,
});

const fixture = [
  make("a", ["develop", "ai"]),
  make("b", ["develop"]),
  make("c", ["research"]),
];

describe("availableCategories", () => {
  it("returns only categories used by at least one project, in canonical order", () => {
    expect(availableCategories(fixture)).toEqual(["develop", "ai", "research"]);
  });

  it("returns an empty list for no projects", () => {
    expect(availableCategories([])).toEqual([]);
  });
});

describe("filterProjects", () => {
  it("returns everything for 'all'", () => {
    expect(filterProjects(fixture, "all")).toHaveLength(3);
  });

  it("narrows to projects that include the category", () => {
    expect(filterProjects(fixture, "develop").map((p) => p.id)).toEqual(["a", "b"]);
    expect(filterProjects(fixture, "ai").map((p) => p.id)).toEqual(["a"]);
  });
});

describe("CATEGORY_LABELS", () => {
  it("labels ai as 'ai / ml'", () => {
    expect(CATEGORY_LABELS.ai).toBe("ai / ml");
  });
});
