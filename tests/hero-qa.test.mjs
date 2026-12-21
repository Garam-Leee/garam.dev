import assert from "node:assert/strict";
import test from "node:test";

import { loadTypeScript } from "./load-typescript.mjs";

const { featuredQuestions, findAnswer, getFollowUpQuestions } = loadTypeScript(
  "src/data/hero-qa.ts",
  { "@/data/profile": { profile: { email: "test@example.com" } } },
);

const labels = [
  "어떤 일을 했나요?",
  "문제를 어떻게 해결하나요?",
  "성능은 어떻게 개선했나요?",
  "어떤 기술을 쓰나요?",
  "함께 이야기하고 싶어요",
  "아키텍처는 어떻게 설계하나요?",
  "N+1 요청은 어떻게 개선했나요?",
  "SEO는 어떻게 개선했나요?",
  "실시간 투표는 어떻게 구현했나요?",
  "복잡한 상태는 어떻게 관리하나요?",
  "권한과 입력 검증은 어떻게 하나요?",
  "Canvas 편집은 어떻게 구현했나요?",
  "팀의 개발 생산성을 어떻게 높이나요?",
  "비즈니스 성과에 어떻게 기여했나요?",
];

test("all 14 prepared questions match distinct answers", () => {
  const answers = labels.map((label) => findAnswer(label));

  assert.equal(new Set(answers.map((answer) => answer.text)).size, labels.length);
  assert.ok(answers.every((answer) => answer.text.length > 0));
  assert.equal(featuredQuestions.length, 5);
});

test("keywords, fallback, and follow-up suggestions remain usable", () => {
  assert.equal(findAnswer("  seo? ").text, findAnswer(labels[7]).text);
  assert.equal(findAnswer("N+1 배치 요청").text, findAnswer(labels[6]).text);
  assert.equal(findAnswer("전혀 관련 없는 질문").href, "/experience");

  const history = [findAnswer(labels[0]), findAnswer(labels[2])];
  const followUps = getFollowUpQuestions(history[1], history);
  assert.equal(followUps.length, 3);
  assert.equal(new Set(followUps.map((item) => item.id)).size, followUps.length);
  assert.ok(followUps.every((item) => !history.some((answer) => answer.text === item.answer.text)));
});
