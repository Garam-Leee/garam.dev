"use client";

import { useState } from "react";

import { Chip, ItemList, ListItem } from "@/components/ui/Primitives";
import { careerProjects } from "@/data/projects";
import type { ProjectCategory } from "@/types/project";

import { ProjectCard } from "./ProjectCard";

const categories = ["전체", "아키텍처", "성능", "실시간", "데이터", "인터랙션", "안정성"] as const;
type Category = "전체" | ProjectCategory;

const orderedProjects = [...careerProjects].sort(
  (a, b) => (a.homeOrder ?? Infinity) - (b.homeOrder ?? Infinity),
);

export default function Projects() {
  const [category, setCategory] = useState<Category>("전체");
  const visibleProjects = orderedProjects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => category === "전체" || project.categories?.includes(category));
  return (
    <section id="projects" className="section-shell">
      <div className="section-container">
        <header className="section-heading">
          <div>
            <p className="section-label">01 / SELECTED WORK</p>
            <h2 className="section-title">문제를 해결한 기록.</h2>
          </div>
          <p className="section-intro">
            구조 설계부터 성능 개선, 실시간 연결까지.
            <br />
            경력에서 직접 다룬 {careerProjects.length}가지 기술 과제입니다.
          </p>
        </header>
        <div className="work-filters" role="group" aria-label="기술 사례 분류">
          {categories.map((item) => (
            <Chip
              key={item}
              variant="filter"
              selected={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </Chip>
          ))}
          <span className="work-filter-count" aria-live="polite">
            {visibleProjects.length}개 사례
          </span>
        </div>
        <ItemList ordered>
          {visibleProjects.map(({ project, index }) => (
            <ListItem key={project.slug}>
              <ProjectCard project={project} index={index} />
            </ListItem>
          ))}
        </ItemList>
      </div>
    </section>
  );
}
