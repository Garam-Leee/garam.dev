import { profile } from "@/data/profile";

export type Answer = {
  text: string;
  href?: string;
  link?: string;
};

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
      text: "웹툰 플랫폼과 헬스케어를 중심으로 다양한 서비스를 개발해 왔어요.\n웹툰 플랫폼에서는 서비스 초기 멤버로 참여해 프론트엔드 아키텍처를 설계하고, 뷰어와 데이터 요청 구조를 개선했어요. 헬스케어에서는 비대면 진료와 실시간 상담, 관리자 시스템을 개발했고요.\n새로운 서비스를 구축하는 것부터 기존 서비스의 성능과 안정성을 개선하는 것까지 경험했어요.",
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
      text: "먼저 문제가 발생하는 조건을 재현하고, 네트워크 요청과 화면 상태를 나눠서 원인을 찾아요.\n웹툰 뷰어에서 간헐적으로 발생하던 애니메이션 오류도 Datadog RUM의 사용자 오류 기록을 바탕으로 추적해 해결했어요.\n프론트엔드만으로 해결하기 어려운 문제라면 백엔드 개발자와 함께 구조적인 개선 방법을 찾아요.",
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
      text: "성능을 개선할 때는 사용자가 어디에서 기다리고 있는지 먼저 살펴봐요.\n웹툰 플랫폼에서는 API 도메인을 분리하고 SWR 캐싱과 재검증 흐름을 개선해 주요 화면의 초기 로딩 시간을 약 2초 단축했어요. 이미지 로딩과 코드 스플리팅도 함께 개선했고요.\n비대면 진료 서비스에서는 랜딩 페이지의 CSR을 SSG로 전환하고 메타데이터를 개선해 Lighthouse SEO 점수를 62점에서 91점으로 높였어요.",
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
      text: "React, Next.js, TypeScript를 주로 사용해요.\n서버 데이터 관리에는 SWR과 React Query를 활용했고, 실시간 상담에는 Agora SDK, 폼 검증에는 React Hook Form을 사용했어요.\nCanvas 기반 편집 기능이나 SQL을 활용한 운영 지표 분석처럼 일반적인 웹 UI를 넘어서는 개발 경험도 있어요.",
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
      text: "새로운 서비스와 기술적인 고민을 함께 이야기하는 건 언제든 환영이에요. 이메일로 편하게 연락해 주세요!",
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
      text: "컴포넌트가 어떤 책임을 가지는지, 어느 범위까지 재사용할 수 있는지를 기준으로 구조를 나눠요.\n웹툰 플랫폼 초기 구축에서는 Atomic Design과 모노레포를 활용해 서비스별 화면과 공통 UI·훅·유틸리티를 분리했어요.\n구조를 설계하는 데서 끝나지 않고 Storybook, 보일러플레이트, ESLint를 통해 팀이 일관된 방식으로 개발할 수 있도록 정리했어요.",
      href: "/projects/shortz",
      link: "아키텍처 사례 보기",
    },
  },
  {
    id: "batch",
    label: "N+1 요청은 어떻게 개선했나요?",
    keywords: ["n+1", "batch", "배치", "페이지네이션", "대량요청"],
    answer: {
      text: "운영 어드민에서 목록의 항목마다 상세 API를 호출하다 보니 데이터가 많아질수록 요청 수도 증가하는 문제가 있었어요.\n이를 ID 목록 기반의 배치 요청으로 전환하고, 응답을 다시 ID별로 매핑해 기존 화면의 데이터 대응 관계를 유지했어요.\n운영 담당자와 백엔드 개발자와 협의해 필요한 조회 범위를 정하고 페이지네이션 상한도 적용했어요.",
      href: "/projects/kpi-dashboard",
      link: "요청 구조 개선 보기",
    },
  },
  {
    id: "seo",
    label: "SEO는 어떻게 개선했나요?",
    keywords: ["seo", "ssg", "검색엔진", "lighthouse", "메타데이터"],
    answer: {
      text: "비대면 진료 서비스에서는 검색 노출이 중요한 랜딩 페이지와 사용자별 데이터가 필요한 기능을 구분했어요.\n공통 콘텐츠를 제공하는 랜딩 페이지는 CSR에서 SSG로 전환해 초기 HTML에 주요 콘텐츠가 포함되도록 개선했어요. 메타데이터도 함께 정리했고요.\n그 결과 Lighthouse SEO 점수를 62점에서 91점으로 높였어요.",
      href: "/projects/ollacare",
      link: "렌더링 개선 사례 보기",
    },
  },
  {
    id: "voting",
    label: "실시간 투표는 어떻게 구현했나요?",
    keywords: ["투표", "웹툰런", "순위", "reactquery", "중복투표"],
    answer: {
      text: "실시간 투표에서는 반복적인 사용자 입력과 계속 변경되는 집계 데이터를 함께 관리해야 했어요.\nReact Query를 기반으로 투표 요청과 데이터 갱신 흐름을 관리하고, 반복 입력으로 불필요한 중복 요청이 발생하지 않도록 제어했어요.\n투표 요청 처리와 집계 결과의 화면 반영을 구분해 사용자가 경연 결과와 순위 변화를 확인할 수 있도록 구현했어요.",
      href: "/projects/webtoon-run",
      link: "웹툰런 사례 보기",
    },
  },
  {
    id: "state",
    label: "복잡한 상태는 어떻게 관리하나요?",
    keywords: ["상태관리", "실시간", "상담", "agora", "재연결", "네트워크오류", "음성", "영상"],
    answer: {
      text: "정상적인 동작뿐 아니라 실패하거나 중단되는 상황도 함께 고려해요.\nAgora SDK 기반 심리상담 서비스에서는 카메라·마이크 권한, 상담 연결과 재연결, 네트워크 오류를 각각 구분해 처리했어요.\n사용자가 현재 어떤 상태인지, 문제가 발생했다면 다음에 무엇을 해야 하는지 알 수 있도록 로딩과 오류 안내 UI를 구성했어요.",
      href: "/projects/counseling",
      link: "실시간 상담 사례 보기",
    },
  },
  {
    id: "admin",
    label: "권한과 입력 검증은 어떻게 하나요?",
    keywords: ["접근제어", "권한", "입력검증", "폼", "reacthookform", "어드민"],
    answer: {
      text: "헬스케어 관리자 시스템에서는 사용자 역할과 API 권한에 따라 접근할 수 있는 화면과 실행할 수 있는 기능이 달랐어요.\n라우트 접근 제어와 메뉴·버튼 노출 정책을 구분해 구현하고, React Hook Form으로 입력 검증과 제출 오류 처리를 공통화했어요.\n물론 프론트엔드의 접근 제어는 사용자 인터페이스를 위한 정책이고, 서버의 권한 검증을 대체하지는 않아요.",
      href: "/projects/healthcare-admin",
      link: "관리자 시스템 사례 보기",
    },
  },
  {
    id: "canvas",
    label: "Canvas 편집은 어떻게 구현했나요?",
    keywords: ["canvas", "도면", "좌표", "창호", "erp", "드래그"],
    answer: {
      text: "건축 ERP에서 사용자가 도면 위에 창호를 직접 배치하고 편집하는 기능을 개발했어요.\n확대·축소와 이동이 포함된 화면에서 드래그한 위치를 Canvas 좌표로 변환해 창호의 위치를 갱신했어요.\n사이드바와 Canvas 상태를 연동하고 크기, 위치, 배치 가능 영역을 검증해 잘못된 배치를 방지했어요.",
      href: "/projects/construction-erp",
      link: "Canvas 구현 사례 보기",
    },
  },
  {
    id: "collaboration",
    label: "팀의 개발 생산성을 어떻게 높이나요?",
    keywords: ["협업", "생산성", "표준화", "storybook", "eslint", "보일러플레이트", "문서화"],
    answer: {
      text: "팀에서 반복적으로 구현하는 부분을 공통화하고, 함께 사용할 수 있는 개발 기준을 마련해요.\n웹툰 플랫폼에서는 공통 UI·훅·유틸리티 패키지를 구축하고 Storybook으로 컴포넌트 사용 방법을 문서화했어요.\nNext.js 보일러플레이트와 ESLint 규칙도 도입해 팀의 개발 환경과 구현 기준을 정리했어요.",
      href: "/projects/shortz",
      link: "개발 환경 표준화 보기",
    },
  },
  {
    id: "business",
    label: "비즈니스 성과에 어떻게 기여했나요?",
    keywords: ["비즈니스", "매출", "kpi", "sql", "지표", "성과", "ga4", "데이터분석", "편성"],
    answer: {
      text: "개발한 기능이 실제 서비스 운영과 의사결정에 어떻게 활용되는지도 중요하게 생각해요.\nSQL 기반 KPI 대시보드와 일일 리포트, 콘텐츠 편성 관리자를 개발해 사용자 행동과 광고 성과를 운영에 활용할 수 있도록 했어요.\n이러한 데이터를 바탕으로 콘텐츠 노출과 편성 전략을 개선했고, 전 분기 대비 서비스 매출 약 27% 증가라는 팀 성과에 기여했어요.",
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

const relatedQuestions: Record<string, string[]> = {
  career: ["architecture", "performance", "state"],
  problem: ["performance", "batch", "state"],
  performance: ["batch", "seo", "architecture"],
  stack: ["architecture", "canvas", "state"],
  contact: ["career", "stack", "problem"],
  architecture: ["collaboration", "performance", "admin"],
  batch: ["business", "performance", "architecture"],
  seo: ["performance", "stack", "career"],
  voting: ["state", "performance", "problem"],
  state: ["admin", "voting", "problem"],
  admin: ["state", "architecture", "canvas"],
  canvas: ["stack", "architecture", "admin"],
  collaboration: ["architecture", "problem", "business"],
  business: ["batch", "performance", "career"],
};

export function getFollowUpQuestions(answer: Answer, history: Answer[] = []): Question[] {
  const current = questions.find((item) => item.answer.text === answer.text);
  const ids = current ? relatedQuestions[current.id] : undefined;

  const preferred = ids
    ? ids.flatMap((id) => questions.filter((item) => item.id === id))
    : featuredQuestions;

  const seen = new Set([...history, answer].map((item) => item.text));

  return [...new Set([...preferred, ...featuredQuestions, ...questions])]
    .filter((item) => !seen.has(item.answer.text))
    .slice(0, 3);
}
