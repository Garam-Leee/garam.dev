import type { CaseBlock } from "./case-study";

export type ProjectDomain = "웹툰" | "운영 도구" | "기업 사이트" | "헬스케어" | "개인 프로젝트";

interface ProjectBase {
  slug: string;
  company?: string;
  periodLabel?: string;
  domain: ProjectDomain;
  featured?: boolean;
  title: string;
  description: string;
  role: string;
  tools: string[];
  team: string;
  period: string;
  relatedLinks: {
    label: string;
    href?: string;
  }[];
  summary: string;
  detailSections: {
    title: string;
    items: string[];
  }[];
}

type ProjectCaseStudy = {
  caseStudy: [CaseBlock, ...CaseBlock[]];
  problem?: string;
  result?: string;
};

type ProjectOverview = {
  caseStudy?: never;
  problem: string;
  result: string;
};

export type Project = ProjectBase & (ProjectCaseStudy | ProjectOverview);

export type ProjectSummary = Pick<
  Project,
  "slug" | "company" | "domain" | "title" | "description" | "tools"
>;
