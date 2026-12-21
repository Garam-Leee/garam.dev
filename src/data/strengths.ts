type Strength = {
  title: string;
  description: string;
  icon: "Code2" | "Gauge" | "MessagesSquare" | "BarChart3";
  metric: string;
  tags: string[];
};

export const strengths: Strength[] = [
  {
    title: "확장 가능한 프론트엔드 아키텍처",
    description:
      "서비스 초기 단계부터 UI의 책임과 재사용 범위를 고려해 Atomic Design 기반 구조를 설계했습니다. 모노레포에서 공통 UI·훅·유틸리티를 패키지로 관리하고, Storybook·Next.js 보일러플레이트·ESLint를 통해 팀의 구현 기준을 표준화했습니다.",
    icon: "Code2",
    metric: "Architecture",
    tags: ["Atomic Design", "Monorepo", "Storybook"],
  },
  {
    title: "렌더링 전략과 데이터 요청 최적화",
    description:
      "화면의 목적과 콘텐츠 특성에 따라 SSR·SSG를 적용하고, API 도메인 분리와 SWR 캐싱·재검증으로 중복 요청과 호출 의존성을 개선했습니다. 운영 어드민의 N+1 요청을 ID 기반 배치 호출로 전환했으며, 웹툰 주요 화면의 초기 로딩 시간을 약 2초 단축했습니다.",
    icon: "Gauge",
    metric: "Performance",
    tags: ["SSR / SSG", "SWR", "Batch Request"],
  },
  {
    title: "복잡한 상태 관리와 서비스 안정성",
    description:
      "실시간 투표의 중복 요청 방지, 음성·영상 상담의 연결·재연결 및 권한 오류 처리, 관리자 시스템의 접근 정책과 입력 검증을 구현했습니다. Datadog RUM을 활용해 운영 환경에서 발생하는 간헐적 오류를 추적했습니다.",
    icon: "MessagesSquare",
    metric: "Reliability",
    tags: ["상태 관리", "예외 처리", "Datadog RUM"],
  },
  {
    title: "데이터 기반 제품 및 운영 개선",
    description:
      "SQL 조회·집계를 기반으로 운영 대시보드 및 일일 리포트를 구축했습니다. Elastic·Datadog·GA4로 사용자 행동과 광고 성과를 분석하고, 이를 콘텐츠 노출·편성 운영에 연결해 전 분기 대비 서비스 매출 약 27% 증가에 기여했습니다.",
    icon: "BarChart3",
    metric: "Data & Operations",
    tags: ["SQL", "KPI 시각화", "Product Analytics"],
  },
];
