type DiagramKind = "architecture" | "data-fetching";

const diagrams: Record<DiagramKind, { title: string; description: string }> = {
  architecture: {
    title: "모노레포 안의 프론트엔드 구성",
    description:
      "Next.js 애플리케이션, Atomic Design, 도메인별 API, SWR, 공통 패키지의 역할을 나열합니다. 요소 사이의 의존 관계를 뜻하지 않습니다.",
  },
  "data-fetching": {
    title: "데이터 요청과 캐시 사용 비교",
    description:
      "개선 전 동일 데이터 요청이 반복됐고, 개선 후 SWR 캐시를 재사용하며 필요한 시점에 재검증합니다.",
  },
};

export function ShortzDiagram({ kind }: { kind: DiagramKind }) {
  const { title, description } = diagrams[kind];
  const titleId = `shortz-${kind}-title`;
  const descriptionId = `shortz-${kind}-description`;

  return (
    <svg
      className="mt-6 block h-auto w-full"
      style={{
        maxWidth: "calc(var(--ds-space-80) * 6)",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--ds-font-12)",
      }}
      viewBox={kind === "architecture" ? "0 0 320 222" : "0 0 320 142"}
      role="img"
      aria-labelledby={`${titleId} ${descriptionId}`}
    >
      <title id={titleId}>{title}</title>
      <desc id={descriptionId}>{description}</desc>
      {kind === "architecture" ? (
        <>
          <rect
            x="1"
            y="1"
            width="318"
            height="220"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
          />
          <text x="16" y="28" fill="var(--color-heading)" fontWeight="600">
            Monorepo
          </text>
          <path
            d="M16 40H304M160 90V206M16 88H304M16 148H304"
            fill="none"
            stroke="var(--color-border)"
          />
          <text x="16" y="62" fill="var(--color-blue)">
            Next.js Application
          </text>
          <text x="16" y="78" fill="var(--color-body)">
            메인 · 작품 상세 · 뷰어 · 편성
          </text>
          <text x="16" y="116" fill="var(--color-blue)">
            Atomic Design
          </text>
          <text x="16" y="134" fill="var(--color-body)">
            UI 구조
          </text>
          <text x="176" y="116" fill="var(--color-blue)">
            Domain API
          </text>
          <text x="176" y="134" fill="var(--color-body)">
            요청 로직 분리
          </text>
          <text x="16" y="176" fill="var(--color-blue)">
            SWR
          </text>
          <text x="16" y="194" fill="var(--color-body)">
            캐싱 · 재검증
          </text>
          <text x="176" y="176" fill="var(--color-blue)">
            Shared Packages
          </text>
          <text x="176" y="194" fill="var(--color-body)">
            공통 UI · 훅 · 유틸
          </text>
        </>
      ) : (
        <>
          <path d="M160 8V134M8 35H312M8 82H312" fill="none" stroke="var(--color-border)" />
          <text x="8" y="24" fill="var(--color-muted)" fontWeight="600">
            BEFORE
          </text>
          <text x="176" y="24" fill="var(--color-blue)" fontWeight="600">
            AFTER
          </text>
          <text x="8" y="61" fill="var(--color-heading)">
            동일 데이터 요청 반복
          </text>
          <text x="176" y="61" fill="var(--color-heading)">
            SWR 캐시 재사용
          </text>
          <text x="8" y="108" fill="var(--color-body)">
            중복 네트워크 요청
          </text>
          <text x="176" y="108" fill="var(--color-green)">
            필요 시 재검증
          </text>
        </>
      )}
    </svg>
  );
}
