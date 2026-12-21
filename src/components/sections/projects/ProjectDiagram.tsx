import type { ProjectDiagramType } from "@/types/project";

const descriptions: Record<ProjectDiagramType, { title: string; detail: string }> = {
  "webtoon-api": {
    title: "웹툰 플랫폼 API 요청 구조",
    detail: "개선 전 통합 API의 순차 요청을 도메인별 API와 SWR 캐시 재사용 구조로 정리했습니다.",
  },
  "batch-request": {
    title: "운영 데이터 요청 구조",
    detail: "항목별 개별 요청을 ID 목록 기반 배치 요청과 응답 매핑으로 변경했습니다.",
  },
  "consultation-state": {
    title: "상담 연결 상태 흐름",
    detail: "권한 확인 뒤 연결을 시도하고, 연결 오류에는 재연결 또는 안내 상태를 제공합니다.",
  },
};

export function ProjectDiagram({ type }: { type: ProjectDiagramType }) {
  const { title, detail } = descriptions[type];
  const titleId = `diagram-${type}-title`;
  const detailId = `diagram-${type}-detail`;

  return (
    <svg
      className="project-diagram"
      viewBox="0 0 320 112"
      role="img"
      aria-labelledby={`${titleId} ${detailId}`}
    >
      <title id={titleId}>{title}</title>
      <desc id={detailId}>{detail}</desc>
      {type === "webtoon-api" && (
        <>
          <text className="project-diagram-before" x="8" y="18">
            BEFORE
          </text>
          <text className="project-diagram-after" x="168" y="18">
            AFTER
          </text>
          <path className="project-diagram-line" d="M8 28H312M8 57H312M8 86H312" />
          <text x="8" y="47">
            통합 API
          </text>
          <text x="8" y="76">
            순차 요청
          </text>
          <text x="8" y="105">
            렌더링
          </text>
          <text className="project-diagram-api" x="168" y="47">
            도메인별 API
          </text>
          <text className="project-diagram-after" x="168" y="76">
            SWR 캐시 재사용
          </text>
          <text x="168" y="105">
            렌더링
          </text>
        </>
      )}
      {type === "batch-request" && (
        <>
          <text className="project-diagram-before" x="8" y="18">
            BEFORE · N+1
          </text>
          <text className="project-diagram-after" x="168" y="18">
            AFTER · BATCH
          </text>
          <path className="project-diagram-line" d="M8 28H312M8 57H312M8 86H312" />
          <text x="8" y="47">
            목록 조회
          </text>
          <text className="project-diagram-before" x="8" y="76">
            항목별 개별 요청
          </text>
          <text x="8" y="105">
            결과 취합
          </text>
          <text x="168" y="47">
            목록 조회
          </text>
          <text className="project-diagram-api" x="168" y="76">
            ID 기반 배치 요청
          </text>
          <text className="project-diagram-after" x="168" y="105">
            응답 ID 매핑
          </text>
        </>
      )}
      {type === "consultation-state" && (
        <>
          <text x="8" y="18">
            권한 확인
          </text>
          <path className="project-diagram-line" d="M8 28H312M8 57H312M8 86H312" />
          <text className="project-diagram-api" x="8" y="47">
            허용 → 연결 시도
          </text>
          <text className="project-diagram-before" x="168" y="47">
            거부 → 설정 안내
          </text>
          <text className="project-diagram-after" x="8" y="76">
            연결 → 상담 진행
          </text>
          <text className="project-diagram-api" x="168" y="76">
            끊김 → 재연결
          </text>
          <text x="8" y="105">
            재연결 성공 → 상담
          </text>
          <text className="project-diagram-before" x="168" y="105">
            실패 → 오류 안내
          </text>
        </>
      )}
    </svg>
  );
}
