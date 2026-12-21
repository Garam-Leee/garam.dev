import type { Project } from "@/types/project";
import { archivedProjects } from "./archived-projects";

export const careerProjects: Project[] = [
  {
    "company": "(주)재담미디어",
    "period": "2023.06 ~ 2026.07",
    "periodLabel": "재직 기간",
    "team": "백엔드·운영 등 유관 담당자와 협업",
    "slug": "shortz",
    "homeOrder": 1,
    "categories": ["아키텍처","성능"],
    "diagram": "webtoon-api",
    "domain": "웹툰",
    "featured": true,
    "title": "웹툰 플랫폼 아키텍처 설계 및 성능 최적화",
    "description": "초기 아키텍처와 공통 패키지를 설계하고, SSR·도메인별 API·SWR 캐싱으로 중복 요청과 렌더링 지연을 줄였습니다.",
    "highlight": "주요 화면 초기 로딩 약 2초 단축",
    "highlights": ["초기 로딩 약 2초 단축", "CSS 번들 크기 22% 감소", "SEO 점수 57 → 96"],
    "role": "초기 아키텍처와 공통 패키지 설계, SSR 데이터 페칭, 뷰어 개발·성능 최적화 및 운영",
    "tools": [
      "Next.js",
      "TypeScript",
      "SWR",
      "SSR",
      "Atomic Design",
      "Monorepo",
      "Storybook",
      "Datadog RUM"
    ],
    "relatedLinks": [
      {
        "label": "웹툰 플랫폼 개발 및 운영"
      },
      {
        "label": "Atomic Design 도입 회고",
        "href": "/posts/atomic-design"
      },
      {
        "label": "Datadog 활용 글",
        "href": "/posts/datadog"
      }
    ],
    "summary": "서비스 초기 구축 멤버로 참여하여 메인, 작품 상세, 뷰어, 편성 등 주요 서비스 화면을 개발했습니다. 확장 가능한 프론트엔드 구조를 설계하고 초기 렌더링, 데이터 요청 및 개발 환경을 개선했습니다.",
    "caseStudy": [
      {
        "kind": "metrics",
        "title": "Key Results",
        "variant": "plain",
        "items": [
          {
            "value": "약 2초 단축",
            "label": "초기 로딩 시간"
          },
          {
            "value": "22% 감소",
            "label": "CSS 번들 크기"
          },
          {
            "value": "57 → 96",
            "label": "SEO 점수"
          }
        ]
      },
      {
        "kind": "statement",
        "title": "Architecture — 서비스 확장을 고려한 구조 설계",
        "text": "기능 확장에 따른 코드 중복과 유지보수 부담을 줄이기 위해 Atomic Design 기반 UI 구조를 적용했습니다. 모노레포를 통해 공통 패키지를 관리하고 재사용 가능한 개발 환경을 구성했습니다.",
        "diagram": "architecture"
      },
      {
        "kind": "statement",
        "title": "Rendering — 초기 콘텐츠 전달 개선",
        "text": "Next.js의 SSR을 활용하여 초기 HTML에 주요 콘텐츠를 포함하도록 구성했습니다. 메인 및 작품 상세 페이지의 초기 콘텐츠 전달과 검색 엔진 최적화를 고려한 렌더링 전략을 적용했습니다."
      },
      {
        "kind": "statement",
        "title": "Data Fetching — 데이터 요청 및 캐싱 최적화",
        "text": "API 요청 로직을 도메인 단위로 분리하고 SWR 기반 캐싱 및 재검증을 적용했습니다. 캐시 재사용을 통해 중복 네트워크 요청을 줄이고 데이터 관리의 일관성을 개선했습니다.",
        "diagram": "data-fetching"
      },
      {
        "kind": "statement",
        "title": "Performance — 초기 로딩 및 리소스 최적화",
        "text": "이미지 콘텐츠 비중이 높은 서비스 특성을 고려하여 리소스 로딩과 CSS 번들을 최적화했습니다. 초기 렌더링 및 데이터 요청 구조를 함께 개선하여 사용자 대기 시간을 줄였습니다."
      },
      {
        "kind": "statement",
        "title": "Developer Experience — 개발 환경 표준화",
        "text": "Storybook 기반 컴포넌트 관리, Next.js 보일러플레이트, ESLint 코드 규칙을 구성하여 일관된 개발 및 협업 환경을 마련했습니다."
      },
      {
        "kind": "statement",
        "title": "Observability — 모니터링 도입과 활용",
        "text": "실제 사용자 환경의 성능과 오류를 파악하기 위해 Datadog RUM 도입 가능성을 검토하고 POC를 진행했습니다. 이후 사용자 오류 기록을 분석해 뷰어 애니메이션 오류와 운영 문제를 추적했습니다."
      },
      {
        "kind": "statement",
        "title": "Retrospective",
        "text": "서비스 초기 구축부터 운영까지 경험하며 개별 기능 구현뿐 아니라 구조적 확장성, 성능, 유지보수성을 함께 고려하는 개발 역량을 쌓았습니다."
      }
    ],
    "detailSections": []
  },
  {
    "slug": "webtoon-run",
    "homeOrder": 5,
    "categories": ["실시간","인터랙션","안정성"],
    "domain": "웹툰",
    "title": "실시간 투표 인터랙션 및 요청 상태 관리",
    "description": "투표·집계·순위 갱신 화면을 개발하고, 중복 투표와 API 요청을 방지해 동시 접속 상황에 대응했습니다.",
    "highlight": "중복 투표·API 요청 방지",
    "role": "실시간 투표·집계·순위 업데이트 개발, 중복 요청 방지 및 성능 최적화",
    "tools": [
      "Next.js",
      "TypeScript",
      "React Query",
      "Emotion",
      "Turborepo",
      "GA4"
    ],
    "team": "PM, Design, FE, BE 협업",
    "period": "2023.06 ~ 2026.07",
    "relatedLinks": [
      {
        "label": "웹툰런",
        "href": "https://webtoonrun.com/"
      }
    ],
    "summary": "실시간 웹툰 경연 서비스의 투표·집계와 순위·결과 업데이트를 개발했습니다. 중복 투표·API 요청을 방지하고 동시 접속 증가에 대응해 요청·렌더링 성능을 최적화했습니다.",
    "caseStudy": [
      {
        "kind": "statement",
        "title": "문제",
        "text": "경연 중 투표·순위를 실시간으로 갱신하면서 중복 투표와 동시 접속 증가에 대응해야 했습니다."
      },
      {
        "kind": "flow",
        "title": "실시간 경연 진행 흐름",
        "steps": [
          {
            "label": "투표",
            "detail": "중복 투표와 중복 API 요청을 방지합니다."
          },
          {
            "label": "집계",
            "detail": "투표 결과를 집계합니다."
          },
          {
            "label": "순위·결과 갱신",
            "detail": "변경된 순위와 결과를 화면에 반영합니다."
          }
        ]
      },
      {
        "kind": "statement",
        "title": "결과",
        "text": "실시간 투표와 순위 갱신으로 경연 진행 상황을 제공했고, 중복 요청 방지와 렌더링 최적화로 동시 접속 환경의 안정성을 개선했습니다."
      }
    ],
    "detailSections": [
      {
        "title": "투표·집계와 실시간 순위 업데이트",
        "items": [
          "Next.js·TypeScript 기반으로 투표·집계 API의 결과를 순위·결과 화면에 연결했습니다.",
          "실시간 투표·순위 갱신으로 사용자가 경연 진행 상황을 확인할 수 있도록 했습니다."
        ]
      },
      {
        "title": "중복 요청 방지와 동시 접속 대응",
        "items": [
          "중복 투표와 중복 API 요청 방지 로직을 구현해 투표 처리 안정성을 개선했습니다.",
          "동시 접속 증가에 대응해 React Query 요청 관리와 화면 렌더링 흐름을 최적화했습니다."
        ]
      }
    ],
    "featured": true,
    "company": "(주)재담미디어",
    "periodLabel": "재직 기간"
  },
  {
    "company": "(주)재담미디어",
    "period": "2023.06 ~ 2026.07",
    "periodLabel": "재직 기간",
    "team": "백엔드·운영 등 유관 담당자와 협업",
    "slug": "kpi-dashboard",
    "homeOrder": 2,
    "categories": ["데이터","성능"],
    "diagram": "batch-request",
    "domain": "운영 도구",
    "featured": true,
    "title": "KPI 대시보드 데이터 조회 구조 최적화",
    "description": "운영 지표를 시각화하고, 항목별 개별 조회와 연속 페이지네이션을 ID 기반 배치 요청으로 정리했습니다.",
    "highlight": "N+1 요청을 배치 호출로 전환",
    "problem": "엑셀 수작업 지표 관리를 웹으로 전환하고, 콘텐츠 편성과 운영 의사결정에 활용할 수 있는 핵심 KPI를 정의해야 했습니다.",
    "result": "KPI 일일 리포트 체계를 구축해 운영 효율을 개선했습니다. 사용자 행동과 광고 성과 분석을 바탕으로 콘텐츠 노출·편성 전략을 개선해 전 분기 대비 서비스 매출 약 27% 증가에 기여했습니다.",
    "role": "SQL 조회·집계 최적화, KPI 정의, 운영 대시보드와 편성 관리자 개발",
    "tools": [
      "SQL",
      "Elastic",
      "Datadog",
      "GA4",
      "데이터 시각화"
    ],
    "relatedLinks": [
      {
        "label": "내부 운영 대시보드"
      }
    ],
    "summary": "SQL 조회·집계와 KPI 정의, 대시보드와 편성 관리자를 개발했습니다. 운영 데이터 분석을 콘텐츠 노출·편성 개선에 연결했습니다.",
    "detailSections": [
      {
        "title": "운영 어드민의 대량 요청 줄이기",
        "items": [
          "목록 항목별 개별 API 호출과 끝까지 이어지는 재귀 페이지네이션이 요청 수를 늘리는 구간을 분석했습니다.",
          "운영·백엔드와 조회 범위를 협의해 페이지네이션 상한을 정하고, ID 목록을 묶어 보내는 batch manager로 N+1 요청을 배치 호출로 전환했습니다.",
          "배치 응답을 ID별로 매핑해 각 목록 항목의 상태를 표시하도록 데이터 흐름을 정리했습니다."
        ]
      },
      {
        "title": "데이터 조회·집계와 대시보드 설계",
        "items": [
          "SQL 기반 데이터 조회·집계를 최적화하고 핵심 KPI와 서비스 운영 대시보드를 설계·개발했습니다.",
          "작품별 조회수, 광고 클릭, 유입 경로, 결제 전환율과 사용자 특성 데이터를 시각화했습니다.",
          "기간별 데이터 조회·필터링 기능과 KPI 일일 리포트 체계를 구축했습니다."
        ]
      },
      {
        "title": "지표를 활용한 콘텐츠 편성",
        "items": [
          "Elastic·Datadog·GA4로 사용자 행동과 광고 성과를 분석했습니다.",
          "콘텐츠 편성 관리자 시스템을 개발하고 데이터에 따라 작품 노출 순서와 메인 화면 편성을 운영했습니다.",
          "콘텐츠 노출·편성 전략 개선을 통해 전 분기 대비 서비스 매출 약 27% 증가에 기여했습니다."
        ]
      }
    ]
  },
  {
    "company": "(주)블루앤트",
    "period": "2022.05.23 ~ 2023.06.13",
    "periodLabel": "재직 기간",
    "team": "서비스 개발 및 운영 협업",
    "slug": "ollacare",
    "homeOrder": 3,
    "categories": ["아키텍처","성능"],
    "domain": "헬스케어",
    "featured": true,
    "title": "비대면 진료 서비스 렌더링 전략 및 SEO 개선",
    "description": "Express 기반 정적 페이지 생성으로 랜딩 페이지를 CSR에서 SSG로 전환하고 이미지·폰트·메타데이터를 정리했습니다.",
    "highlight": "Lighthouse SEO 62 → 91",
    "problem": "예약·병원 검색·후기 등 핵심 기능을 운영하면서 사용자 유입 증가에 대응하고, 주요 랜딩 페이지의 로딩과 검색 접근성을 개선해야 했습니다.",
    "result": "주요 랜딩 페이지의 Lighthouse SEO 점수를 62점에서 91점으로 개선했습니다. 수백만 명 규모의 사용자가 이용하는 서비스에서 사용자 유입 증가에 대응하며 안정화와 핵심 기능 개선에 기여했습니다.",
    "role": "핵심 사용자 기능 개발·운영, 요청 및 렌더링 최적화",
    "tools": [
      "React",
      "TypeScript",
      "SWR",
      "SSG",
      "코드 스플리팅",
      "Lighthouse"
    ],
    "relatedLinks": [
      {
        "label": "비대면 진료 플랫폼"
      }
    ],
    "summary": "React·TypeScript 기반 핵심 기능을 개발하고, SWR 캐싱과 자산 최적화, Express 기반 정적 페이지 생성으로 CSR에서 SSG로 전환해 메타데이터를 개선했습니다.",
    "detailSections": [
      {
        "title": "핵심 기능과 데이터 요청 최적화",
        "items": [
          "예약, 병원 검색, 후기 등 핵심 사용자 기능을 개발하고 운영했습니다.",
          "예약·병원 검색·후기 화면의 데이터 요청에 SWR 캐싱·재검증 전략을 적용해 중복 API 호출을 줄이고 화면 응답성을 개선했습니다."
        ]
      },
      {
        "title": "렌더링·자산·검색 최적화",
        "items": [
          "이미지·폰트 로딩을 최적화하고 화면 단위로 코드를 분리해 LCP, 번들 크기와 데이터 전송량을 개선했습니다.",
          "주요 랜딩 페이지의 CSR 렌더링을 SSG로 전환하고 메타데이터를 정리했습니다. 이후 Lighthouse SEO 점수를 62점에서 91점으로 개선했습니다."
        ]
      },
      {
        "title": "운영 환경 변화와 사용자 경험",
        "items": [
          "로딩·오류 UI를 개선하고 사용자 행동 데이터·VOC 분석을 바탕으로 UX를 고도화했습니다.",
          "KB헬스케어 인수 이후 서비스 활용 환경에 맞춰 기존 플랫폼 기능을 개선하고 고도화했습니다."
        ]
      }
    ]
  },
  {
    "company": "(주)블루앤트",
    "period": "2022.05.23 ~ 2023.06.13",
    "periodLabel": "재직 기간",
    "team": "서비스 개발 및 운영 협업",
    "slug": "counseling",
    "homeOrder": 6,
    "categories": ["실시간","안정성"],
    "diagram": "consultation-state",
    "domain": "헬스케어",
    "title": "실시간 화상 상담 인터페이스 및 연결 상태 관리",
    "description": "Agora SDK 기반 음성·영상 상담을 구현하고 카메라·마이크 권한, 연결·재연결 및 네트워크 오류 상태를 화면에 반영했습니다.",
    "highlight": "권한·연결·재연결 예외 처리",
    "problem": "신규 심리상담 플랫폼에서 실시간 상담을 제공하고 카메라·마이크 권한, 연결 실패와 네트워크 오류를 사용자에게 안내해야 했습니다.",
    "result": "실시간 음성·영상 상담을 포함한 신규 심리상담 서비스를 런칭하고 안정화했습니다. 연결 실패·권한 오류 등 예외 상황의 사용자 안내 체계를 구축했습니다.",
    "role": "프론트엔드 설계·신규 구축, 실시간 상담과 연결 상태 처리",
    "tools": [
      "React",
      "TypeScript",
      "Agora SDK",
      "상태 관리"
    ],
    "relatedLinks": [
      {
        "label": "심리상담 서비스"
      }
    ],
    "summary": "상담 신청·상담사 탐색·후기와 Agora SDK 기반 실시간 상담을 구현하고, 권한·연결·재연결·오류 상태를 화면 흐름과 함께 설계했습니다.",
    "detailSections": [
      {
        "title": "상담 플랫폼 신규 구축",
        "items": [
          "React·TypeScript 기반 심리상담 플랫폼 프론트엔드를 설계하고 신규 구축했습니다.",
          "상담 신청, 상담사 탐색, 후기 기능과 Agora SDK 기반 실시간 음성·영상 상담을 구현했습니다."
        ]
      },
      {
        "title": "권한·연결·오류 상태 처리",
        "items": [
          "Agora SDK 상담 연결을 중심으로 카메라·마이크 권한, 연결·재연결과 네트워크 오류 상태를 처리했습니다.",
          "상담 상태 관리와 로딩·오류 안내 UI를 설계해 예외 상황에서도 다음 행동을 알 수 있도록 했습니다."
        ]
      }
    ]
  },
  {
    "company": "(주)블루앤트",
    "period": "2022.05.23 ~ 2023.06.13",
    "periodLabel": "재직 기간",
    "team": "서비스 개발 및 운영 협업",
    "slug": "healthcare-admin",
    "homeOrder": 7,
    "categories": ["안정성"],
    "domain": "운영 도구",
    "title": "헬스케어 운영 관리 인터페이스 및 접근 제어",
    "description": "병원·상담사·파트너사·운영자별 라우트·메뉴·버튼 접근 정책과 공통 입력 검증을 구현했습니다.",
    "highlight": "역할·API 권한 기반 접근 제어",
    "problem": "병원·상담사·파트너사·운영자마다 다른 접근 권한과 입력 정책을 일관되게 처리하고 운영 데이터의 정합성을 확보해야 했습니다.",
    "result": "역할 기반 권한 정책과 입력 검증으로 운영 데이터의 정합성과 관리 안정성을 개선했습니다. 공통 컴포넌트와 화면 패턴 재사용으로 개발·유지보수 효율을 개선했습니다.",
    "role": "관리자 시스템 개발, 역할 기반 권한 정책 및 폼 검증 구현",
    "tools": [
      "React",
      "TypeScript",
      "React Hook Form",
      "접근 제어"
    ],
    "relatedLinks": [
      {
        "label": "내부 관리자 시스템"
      }
    ],
    "summary": "사용자 역할과 API 권한을 라우트·메뉴·버튼 정책으로 연결하고, 공통 폼 검증과 예외 처리로 운영 시스템의 안정성을 높였습니다.",
    "detailSections": [
      {
        "title": "역할과 API 권한 기반 화면 정책",
        "items": [
          "병원·상담사·파트너사·운영자용 관리자 시스템을 React·TypeScript로 개발했습니다.",
          "사용자 역할과 API 권한에 따른 라우트 접근 제어, 메뉴·버튼 노출 정책을 설계하고 구현했습니다."
        ]
      },
      {
        "title": "입력 검증과 공통 화면 패턴",
        "items": [
          "React Hook Form으로 입력값 검증과 제출 오류 처리를 공통화하고, 폼 컴포넌트를 재사용할 수 있게 설계했습니다.",
          "반복되는 화면 패턴과 컴포넌트를 재사용해 관리자 시스템의 개발·유지보수 효율을 개선했습니다."
        ]
      }
    ]
  },
  {
    "slug": "construction-erp",
    "homeOrder": 4,
    "categories": ["인터랙션"],
    "domain": "운영 도구",
    "company": "주식회사 하이컴텍",
    "period": "2022.02.07 ~ 2022.05.19",
    "periodLabel": "재직 기간",
    "team": "현업 요구사항 기반 개발",
    "title": "Canvas 기반 건축 도면 인터페이스 개발",
    "description": "Canvas 좌표계와 화면 상태를 연동해 창호 배치·이동·삭제를 구현하고 배치 가능 영역을 검증했습니다.",
    "highlight": "좌표 변환·배치 영역 검증 구현",
    "problem": "건축 ERP에서 창호를 도면에 배치하고 편집할 수 있는 인터랙션과, 크기·위치·배치 가능 영역에 대한 검증이 필요했습니다.",
    "result": "창호 배치부터 위치 조정까지의 도면 편집 작업을 지원했습니다. 창호 크기·위치·배치 가능 영역 검증으로 잘못된 배치를 방지하고 데이터 정합성을 개선했습니다.",
    "role": "ERP 프론트엔드 개발·유지보수, Canvas 도면 편집 구현",
    "tools": [
      "React",
      "Canvas",
      "좌표 변환",
      "Drag & Drop"
    ],
    "relatedLinks": [
      {
        "label": "삼익가구 건축 ERP"
      }
    ],
    "summary": "자재·견적·프로젝트 관리 기능을 개발하고, Canvas 좌표와 사이드바 상태를 연동해 창호 배치·선택·이동·삭제 인터랙션을 구현했습니다.",
    "detailSections": [
      {
        "title": "Canvas 도면 인터랙션",
        "items": [
          "Canvas 좌표계와 화면 좌표 사이의 변환을 적용해 드래그 앤 드롭 창호 배치와 위치 업데이트를 구현했습니다.",
          "확대·축소·이동과 창호 선택·이동·삭제 등 도면 편집 기능을 개발했습니다."
        ]
      },
      {
        "title": "화면 상태 연동과 배치 검증",
        "items": [
          "사이드바 UI와 Canvas 상태를 연동하고 창호 크기·위치·배치 영역 검증 로직을 구현했습니다.",
          "React 기반 자재·견적·프로젝트 관리 기능을 유지보수하고 현업 요구사항에 따라 기능과 UI를 개선했습니다."
        ]
      }
    ]
  },
  {
    "slug": "private-cloud",
    "homeOrder": 8,
    "categories": ["데이터"],
    "domain": "운영 도구",
    "company": "(주)바로에이아이",
    "period": "2021.07.19 ~ 2022.01.31",
    "periodLabel": "재직 기간",
    "team": "화면 정책 및 개발 규칙 협업",
    "title": "Private Cloud 인프라 관리 대시보드 개발",
    "description": "React 기반 운영 대시보드·어드민을 개발하고 대학별 UI 요구사항과 화면 정책을 공통 가이드로 정리했습니다.",
    "highlight": "대학별 어드민 UI·개발 기준 표준화",
    "problem": "대학별 브랜드·디자인 요구사항에 대응하면서 운영 대시보드의 화면 일관성과 팀의 공통 개발 기준을 마련해야 했습니다.",
    "result": "UI 가이드와 개발 규칙을 표준화해 화면 일관성과 협업 기준을 마련했습니다. 공통 UI 재사용과 업무 문서화로 반복 작업을 줄이고 유지보수 효율을 개선했습니다.",
    "role": "운영 대시보드 개발·유지보수, UI 퍼블리싱과 가이드 정리",
    "tools": [
      "React",
      "시맨틱 HTML",
      "CSS",
      "공통 컴포넌트"
    ],
    "relatedLinks": [
      {
        "label": "Private Cloud 운영 대시보드"
      }
    ],
    "summary": "React 기반 운영 대시보드·어드민을 개발하고, 시맨틱 HTML과 CSS로 대학별 UI를 구현했습니다. 화면 정책·가이드·매뉴얼·개발 규칙을 정리했습니다.",
    "detailSections": [
      {
        "title": "대시보드와 대학별 어드민 UI",
        "items": [
          "React 기반 Private Cloud 운영 대시보드와 어드민 화면을 개발하고 유지보수했습니다.",
          "시맨틱 HTML과 웹 표준을 고려한 마크업, CSS 기반 UI 퍼블리싱을 수행했습니다.",
          "대학별 브랜드 컬러와 디자인 요구사항에 따라 관리자 UI를 커스터마이징했습니다."
        ]
      },
      {
        "title": "UI·협업 기준 표준화",
        "items": [
          "화면 구성과 UI 정책을 정의하고 퍼블리싱 가이드·업무 매뉴얼·팀 개발 규칙을 수립했습니다.",
          "공통 컴포넌트를 재사용하고 업무를 문서화해 반복 작업과 유지보수 부담을 줄였습니다."
        ]
      }
    ]
  }
];

export const projects: Project[] = [...careerProjects, ...archivedProjects];
