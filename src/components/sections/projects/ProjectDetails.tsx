
import { CaseStudyBlock } from "./CaseStudyBlock";
import { GlassPanel } from "@/components/ui/Glass";
import type { Project } from "@/types/project";
import { ProjectInfo } from "./ProjectInfo";
import { ProjectSummaryCard } from "./ProjectSummaryCard";

export function ProjectDetails({ project }: { project: Project }) {
  const { caseStudy, problem, result, detailSections } = project;

  const showProblem =
    Boolean(problem) &&
    !caseStudy?.some(
      (block) =>
        block.kind === "statement" && block.title === "문제"
    );

  const showResult =
    Boolean(result) &&
    !caseStudy?.some(
      (block) =>
        block.kind === "statement" && block.title === "결과"
    );

  return (
    <>
      <ProjectInfo project={project} />

      {(showProblem || showResult) && (
        <div
          className={`mt-3 grid gap-3 ${
            showProblem && showResult ? "md:grid-cols-2" : ""
          }`}
        >
          {showProblem && problem && (
            <ProjectSummaryCard
              title="문제"
              content={problem}
            />
          )}

          {showResult && result && (
            <ProjectSummaryCard
              title="결과"
              content={result}
            />
          )}
        </div>
      )}

      {caseStudy && (
        <div className="mt-10">
          {caseStudy.map((block) => (
            <CaseStudyBlock
              key={block.title}
              block={block}
            />
          ))}
        </div>
      )}

      {detailSections.length > 0 && (
        <section className="mt-6">
          <h2 className="px-1 text-ds-18 font-bold tracking-[-0.035em] text-heading">
            상세 내용
          </h2>

          <div className="mt-4 space-y-3">
            {detailSections.map((section) => (
              <GlassPanel
                as="section"
                key={section.title}
                className="rounded-xl p-4 sm:p-5"
              >
                <h3 className="text-ds-15 font-bold text-heading">
                  {section.title}
                </h3>

                <ul className="mt-3 space-y-2 text-ds-14 leading-[1.68] text-body">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="grid grid-cols-[6px_1fr] gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-1.5 w-1.5 rounded-full bg-blue"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
