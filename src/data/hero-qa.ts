import { profile } from "@/data/profile";

export type Answer = { text: string; href?: string; link?: string };
type Question = {
  id: string;
  label: string;
  keywords: string[];
  answer: Answer;
  featured?: boolean;
};

const questions: Question[] = [
  {
    id: "career",
    featured: true,
    label: "어떤 일을 했나요?",
    keywords: ["경력", "회사", "프로젝트", "경험", "소개", "무슨일", "어떤일"],
    answer: {
      text: "웹툰 플랫폼의 초기 아키텍처와 SSR 데이터 흐름을 설계하고, 뷰어와 운영 도구를 개발했습니다. 헬스케어에서는 비대면 진료, 실시간 상담, 역할별 관리자 시스템을 구축했습니다. 공통 구조 설계부터 성능 개선과 운영 오류 대응까지 경험했습니다.",
      href: "/experience",
      link: "경력 자세히 보기",
    },
  },
  {
    id: "problem",
    featured: true,
    label: "문제를 어떻게 해결하나요?",
    keywords: ["문제", "해결", "오류", "장애", "디버깅", "datadogrum", "일하는방식"],
    answer: {
      text: "증상을 재현하고 네트워크 요청과 화면 상태를 분리해 원인을 좁힙니다. 웹툰 뷰어의 간헐적인 애니메이션 오류는 Datadog RUM의 사용자 오류 기록을 바탕으로 추적해 해결했습니다. API 구조에 문제가 있다면 백엔드와 함께 개선 범위를 조정합니다.",
      href: "/projects/shortz",
      link: "문제 해결 사례 보기",
    },
  },
  {
    id: "performance",
    featured: true,
    label: "성능은 어떻게 개선했나요?",
    keywords: ["성능", "속도", "로딩", "swr", "api", "캐시", "최적화", "렌더링", "ssr"],
    answer: {
      text: "웹툰 플랫폼에서는 API 도메인 분리와 SWR 캐싱·재검증으로 중복 요청과 호출 의존성을 줄여 주요 화면의 초기 로딩을 약 2초 단축했습니다. 이미지 로딩과 코드 스플리팅도 개선했습니다. 비대면 진료 랜딩 페이지에서는 CSR을 SSG로 전환하고 메타데이터를 개선해 Lighthouse SEO 점수를 62점에서 91점으로 높였습니다.",
      href: "/projects/shortz",
      link: "성능 개선 사례 보기",
    },
  },
  {
    id: "stack",
    featured: true,
    label: "어떤 기술을 쓰나요?",
    keywords: [
      "기술스택",
      "어떤기술",
      "주력기술",
      "스택",
      "react",
      "next",
      "typescript",
      "툴",
      "기술",
    ],
    answer: {
      text: "React·Next.js·TypeScript를 주로 사용합니다. 서버 데이터 관리에는 SWR과 React Query, 실시간 상담에는 Agora SDK, 입력 검증에는 React Hook Form을 사용했습니다. Canvas 기반 편집 기능과 SQL 기반 운영 지표 분석도 경험했습니다.",
      href: "/#about",
      link: "핵심 역량 보기",
    },
  },
  {
    id: "contact",
    featured: true,
    label: "함께 이야기하고 싶어요",
    keywords: ["연락", "이메일", "채용", "대화", "문의", "함께이야기", "메일"],
    answer: {
      text: "이메일로 연락해 주세요. 직접 답장드리겠습니다.",
      href: `mailto:${profile.email}`,
      link: "이메일 보내기",
    },
  },
  {
    id: "architecture",
    label: "아키텍처는 어떻게 설계하나요?",
    keywords: [
      "아키텍처",
      "atomicdesign",
      "모노레포",
      "monorepo",
      "공통패키지",
      "구조설계",
      "컴포넌트설계",
    ],
    answer: {
      text: "UI의 책임과 재사용 범위를 기준으로 구조를 나눕니다. 웹툰 플랫폼 초기 구축에서는 Atomic Design과 모노레포를 활용해 공통 UI·훅·유틸리티를 패키지로 관리했습니다. Storybook과 보일러플레이트, ESLint로 팀의 구현 기준도 정리했습니다.",
      href: "/projects/shortz",
      link: "아키텍처 사례 보기",
    },
  },
  {
    id: "batch",
    label: "N+1 요청은 어떻게 개선했나요?",
    keywords: ["n+1", "batch", "배치", "페이지네이션", "대량요청"],
    answer: {
      text: "운영 어드민의 항목별 API 호출을 ID 목록 기반 배치 요청으로 전환했습니다. 배치 응답을 ID별로 매핑해 기존 항목 상태를 유지하고, 운영·백엔드와 협의해 페이지네이션 상한을 설정했습니다.",
      href: "/projects/kpi-dashboard",
      link: "요청 구조 개선 보기",
    },
  },
  {
    id: "seo",
    label: "SEO는 어떻게 개선했나요?",
    keywords: ["seo", "ssg", "검색엔진", "lighthouse", "메타데이터"],
    answer: {
      text: "비대면 진료 서비스의 주요 랜딩 페이지를 CSR에서 SSG로 전환하고 메타데이터를 정리했습니다. Lighthouse SEO 점수를 62점에서 91점으로 개선했습니다.",
      href: "/projects/ollacare",
      link: "렌더링 개선 사례 보기",
    },
  },
  {
    id: "voting",
    label: "실시간 투표는 어떻게 구현했나요?",
    keywords: ["투표", "웹툰런", "순위", "reactquery", "중복투표"],
    answer: {
      text: "React Query 기반으로 투표 요청과 집계 데이터를 관리했습니다. 반복 입력에 따른 중복 API 요청을 방지하고 투표 결과와 순위 변경을 화면에 반영했습니다.",
      href: "/projects/webtoon-run",
      link: "웹툰런 사례 보기",
    },
  },
  {
    id: "state",
    label: "복잡한 상태는 어떻게 관리하나요?",
    keywords: ["상태관리", "실시간", "상담", "agora", "재연결", "네트워크오류", "음성", "영상"],
    answer: {
      text: "심리상담 서비스에서 Agora SDK 기반 음성·영상 상담을 구현하고 카메라·마이크 권한, 연결·재연결, 네트워크 오류를 화면 상태와 연결했습니다. 로딩과 오류 안내를 통해 사용자가 다음 행동을 알 수 있도록 구성했습니다.",
      href: "/projects/counseling",
      link: "실시간 상담 사례 보기",
    },
  },
  {
    id: "admin",
    label: "권한과 입력 검증은 어떻게 하나요?",
    keywords: ["접근제어", "권한", "입력검증", "폼", "reacthookform", "어드민"],
    answer: {
      text: "사용자 역할과 API 권한에 따라 라우트 접근 및 메뉴·버튼 노출 정책을 구현했습니다. React Hook Form으로 입력 검증과 제출 오류 처리를 공통화했습니다. 프론트엔드 접근 정책은 서버의 권한 검증을 대체하지 않습니다.",
      href: "/projects/healthcare-admin",
      link: "관리자 시스템 사례 보기",
    },
  },
  {
    id: "canvas",
    label: "Canvas 편집은 어떻게 구현했나요?",
    keywords: ["canvas", "도면", "좌표", "창호", "erp", "드래그"],
    answer: {
      text: "화면 좌표와 Canvas 좌표 사이의 변환을 적용해 창호 배치와 이동을 구현했습니다. 사이드바와 Canvas 상태를 연동하고 크기·위치·배치 가능 영역을 검증했습니다.",
      href: "/projects/construction-erp",
      link: "Canvas 구현 사례 보기",
    },
  },
  {
    id: "collaboration",
    label: "팀의 개발 생산성을 어떻게 높이나요?",
    keywords: ["협업", "생산성", "표준화", "storybook", "eslint", "보일러플레이트", "문서화"],
    answer: {
      text: "반복 구현을 줄이기 위해 공통 패키지를 구축하고 Storybook으로 사용 예시를 문서화했습니다. Next.js 보일러플레이트와 ESLint 규칙을 도입해 팀의 개발 환경과 구현 기준을 정리했습니다.",
      href: "/projects/shortz",
      link: "개발 환경 표준화 보기",
    },
  },
  {
    id: "business",
    label: "비즈니스 성과에 어떻게 기여했나요?",
    keywords: ["비즈니스", "매출", "kpi", "sql", "지표", "성과", "ga4", "데이터분석", "편성"],
    answer: {
      text: "SQL 기반 KPI 대시보드와 일일 리포트, 콘텐츠 편성 관리자를 개발했습니다. 사용자 행동과 광고 성과 분석을 콘텐츠 노출 전략에 연결해 전 분기 대비 서비스 매출 약 27% 증가라는 팀 성과에 기여했습니다.",
      href: "/projects/kpi-dashboard",
      link: "데이터 기반 운영 사례 보기",
    },
  },
];

export const featuredQuestions = questions.filter(({ featured }) => featured);
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[?!.。？！]/g, "");

export function findAnswer(question: string): Answer {
  const normalized = normalize(question);
  const exact = questions.find(({ label }) => normalize(label) === normalized);
  if (exact) return exact.answer;
  // 기술명만 포함된 경우보다 구체적인 질문 의도를 우선합니다.
  const ranked = questions
    .map((item) => ({
      item,
      score: item.keywords.reduce(
        (sum, keyword) =>
          sum +
          (normalized.includes(normalize(keyword))
            ? (item.id === "stack" ? 1 : 3) + normalize(keyword).length / 10
            : 0),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  const bestMatch = ranked[0];
  if (bestMatch && bestMatch.score > 0) return bestMatch.item.answer;
  return {
    text: "아직 준비되지 않은 질문이에요. 경력과 프로젝트 사례를 둘러보시거나 이메일로 직접 문의해 주세요.",
    href: "/experience",
    link: "경력기술서 보기",
  };
}
