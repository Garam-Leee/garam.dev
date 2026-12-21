type Strength = { title: string; description: string; icon: "Code2" | "Gauge" | "MessagesSquare" | "BarChart3"; metric: string; tags: string[] };

export const strengths: Strength[] = [
  {
    "title": "공통 구조와 AI 활용 기준 설계",
    "description": "Atomic Design과 모노레포 공통 패키지로 UI·훅·유틸리티를 관리하고 Storybook·ESLint로 구현 기준을 문서화했습니다. AI가 기존 디자인 시스템을 재사용하도록 컴포넌트 가이드와 에이전트 작업 흐름을 정리해 수정·미리보기·문서화·MR 작성까지 연결했습니다.",
    "icon": "Code2",
    "metric": "Architecture & AI",
    "tags": [
      "Atomic Design",
      "Monorepo",
      "AI Agent"
    ]
  },
  {
    "title": "렌더링과 데이터 요청 최적화",
    "description": "Next.js SSR·SSG를 화면 목적에 맞춰 적용하고, 도메인별 API와 SWR 캐싱·재검증으로 중복 호출과 요청 의존성을 줄였습니다. 운영 어드민에서는 ID 기반 배치 요청과 페이지네이션 상한으로 과다 호출을 정리했고, 웹툰 주요 화면의 초기 로딩은 약 2초 단축했습니다.",
    "icon": "Gauge",
    "metric": "Performance",
    "tags": [
      "SSR / SSG",
      "SWR",
      "API 최적화"
    ]
  },
  {
    "title": "보안 요구사항과 운영 상태 검증",
    "description": "보안 감사에서 나온 여러 요구사항을 확인하고 관련 기능·정책을 수정했습니다. 역할별 접근 제어와 React Hook Form 입력 검증을 구현하고, Datadog RUM의 오류·사용자 세션으로 운영 문제를 재현해 수정 후 재발 여부를 확인했습니다.",
    "icon": "MessagesSquare",
    "metric": "Security & Reliability",
    "tags": [
      "접근 제어",
      "React Hook Form",
      "보안 감사 대응"
    ]
  },
  {
    "title": "운영 데이터를 의사결정으로 연결",
    "description": "SQL 조회·집계로 작품 조회수·광고 클릭·결제 전환율을 대시보드에 시각화하고 기간별 필터와 일일 리포트를 만들었습니다. Elastic·Datadog·GA4 분석을 편성 관리자 운영에 연결해 전 분기 대비 매출 약 27% 증가에 기여했습니다.",
    "icon": "BarChart3",
    "metric": "Data & Operations",
    "tags": [
      "SQL",
      "KPI 시각화",
      "Datadog / GA4"
    ]
  }
];
