import type { CaseBlock } from "./case-study";

export type ProjectDomain = "웹툰" | "운영 도구" | "기업 사이트" | "헬스케어" | "개인 프로젝트";
export type ProjectCategory = "아키텍처" | "성능" | "실시간" | "데이터" | "인터랙션" | "안정성";
export type ProjectDiagramType = "webtoon-api" | "batch-request" | "consultation-state";

interface ProjectBase {
  slug: string;
  company?: string;
  periodLabel?: string;
  domain: ProjectDomain;
  featured?: boolean;
  homeOrder?: number;
  categories?: ProjectCategory[];
  diagram?: ProjectDiagramType;
  highlight?: string;
  highlights?: string[];
  title: string;
  description: string;
  role: string;
  tools: string[];
  team: string;
  period: string;
  relatedLinks: { label: string; href?: string }[];
  summary: string;
  detailSections: { title: string; items: string[] }[];
}

export type Project = ProjectBase &
  (
    | { caseStudy: [CaseBlock, ...CaseBlock[]]; problem?: never; result?: never }
    | { caseStudy?: never; problem: string; result: string }
  );
