const emphasis = [
  "초기 로딩 시간을 약 2초 단축",
  "62점에서 91점",
  "서비스 매출 약 27% 증가",
  "API 도메인을 분리하고 SWR 캐싱과 재검증",
  "Atomic Design과 모노레포",
  "ID 목록 기반의 배치 요청",
  "CSR에서 SSG로 전환",
  "React, Next.js, TypeScript",
  "Datadog RUM의 사용자 오류 기록",
  "라우트 접근 제어",
  "Canvas 좌표로 변환",
  "SQL 기반 KPI 대시보드",
  "카메라·마이크 권한, 상담 연결과 재연결",
  "React Query를 기반으로 투표 요청과 데이터 갱신",
];

const pattern = new RegExp(
  `(${emphasis.map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  "g",
);
const highlighted = new Set(emphasis);

type Props = {
  text: string;
  visibleCount?: number;
  emphasize?: boolean;
};

export function HeroAnswerText({ text, visibleCount, emphasize = false }: Props) {
  let remaining = visibleCount ?? Infinity;

  return text.split("\n").map((paragraph, index) => {
    if (remaining <= 0) return null;
    const parts = emphasize ? paragraph.split(pattern) : [paragraph];
    const content = parts.map((part, partIndex) => {
      const characters = Array.from(part);
      const visible = characters.slice(0, Math.max(0, remaining)).join("");
      remaining -= characters.length;
      if (!visible) return null;
      return emphasize && highlighted.has(part) ? (
        <strong key={partIndex}>{visible}</strong>
      ) : (
        visible
      );
    });
    remaining -= 1;
    return <p key={index}>{content}</p>;
  });
}
