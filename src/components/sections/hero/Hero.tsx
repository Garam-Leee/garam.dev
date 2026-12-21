
"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import {
  featuredQuestions as questions,
  findAnswer,
  type Answer,
} from "@/data/hero-qa";

import "@/styles/hero.css";

type Message = Answer & {
  id: number;
  role: "visitor" | "garam";
};

export default function Hero() {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingId, setTypingId] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  const conversationRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextMessageId = useRef(0);

  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;

      event.preventDefault();
      inputRef.current?.blur();

      setExpanded(false);
      setDraft("");
      setMessages([]);
      setTypingId(null);
      setVisibleCount(0);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  useEffect(() => {
    if (typingId === null) return;

    const answer = messages.find(
      (message) => message.id === typingId,
    );

    if (!answer) return;

    const length = Array.from(answer.text).length;
    let count = 0;

    const timer = window.setInterval(() => {
      count = Math.min(count + 3, length);

      setVisibleCount(count);

      if (count >= length) {
        window.clearInterval(timer);
        setTypingId(null);
      }
    }, 24);

    return () => {
      window.clearInterval(timer);
    };
  }, [typingId, messages]);

  useEffect(() => {
    if (!expanded || !conversationRef.current) return;

    const conversation = conversationRef.current;

    conversation.scrollTop = conversation.scrollHeight;
  }, [expanded, messages, typingId, visibleCount]);

  function ask(
    question: string,
    answer: Answer = findAnswer(question),
  ) {
    const visitorId = ++nextMessageId.current;
    const answerId = ++nextMessageId.current;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setExpanded(true);
    setDraft("");
    setVisibleCount(0);
    setTypingId(reduceMotion ? null : answerId);

    setMessages((current) => [
      ...current,
      {
        id: visitorId,
        role: "visitor",
        text: question,
      },
      {
        id: answerId,
        role: "garam",
        ...answer,
      },
    ]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = draft.trim();

    if (!question) return;

    ask(question);
  }

  return (
    <section
      id="hero"
      className={`hero-section hero-introduction${
        expanded ? " is-expanded" : ""
      }`}
    >
      <div className="hero-introduction-inner">
        {!expanded ? (
          <div className="hero-introduction-heading">
            <span className="hero-profile" aria-hidden="true">
              <Image
                src="/garam-chat-avatar.webp"
                alt=""
                width={72}
                height={72}
                priority
              />
              <span className="hero-profile-status" />
            </span>

            <div className="hero-heading-copy">
              <h1 lang="en">
                <span className="hero-headline-line">
                  I&apos;m{" "}
                  <span className="hero-name">Garam Lee</span>{" "}
                  — based in Seoul.
                </span>

                <span className="hero-headline-line">
                  I make complex services feel{" "}
                  <em>clear and reliable.</em>
                </span>
              </h1>

              <p>
                웹툰·헬스케어·운영 도구에서 구조를 설계하고
                성능과 안정성을 개선해왔습니다.
              </p>
            </div>
          </div>
        ) : (
          <div
            className="hero-conversation"
            ref={conversationRef}
            data-lenis-prevent
            aria-live="polite"
            aria-label="이가람에 대한 질문과 답변"
          >
            <div className="hero-message hero-message-garam">
              <span className="hero-avatar" aria-hidden="true">
                <Image
                  src="/garam-chat-avatar.webp"
                  alt=""
                  width={36}
                  height={36}
                />
              </span>

              <div className="hero-bubble">
                안녕하세요, 프론트엔드 개발자 이가람입니다.
                제 경력과 작업에 관해 궁금한 점을 물어보세요.
              </div>
            </div>

            {messages.map((message) => {
              const isTyping = message.id === typingId;
              const characters = Array.from(message.text);
              const isComplete =
                !isTyping || visibleCount >= characters.length;

              return (
                <div
                  className={`hero-message hero-message-${message.role}`}
                  key={message.id}
                >
                  {message.role === "garam" && (
                    <span
                      className="hero-avatar"
                      aria-hidden="true"
                    >
                      <Image
                        src="/garam-chat-avatar.webp"
                        alt=""
                        width={36}
                        height={36}
                      />
                    </span>
                  )}

                  <div className="hero-bubble">
                    {isTyping ? (
                      <>
                        <span aria-hidden="true">
                          {characters.slice(0, visibleCount).join("")}
                        </span>

                        <span className="sr-only">
                          {message.text}
                        </span>

                        {!isComplete && (
                          <span
                            className="hero-typing-cursor"
                            aria-hidden="true"
                          />
                        )}
                      </>
                    ) : (
                      message.text
                    )}

                    {message.href && isComplete && (
                      <Link
                        href={message.href}
                        className="hero-answer-link"
                      >
                        {message.link ?? "자세히 보기"}
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="hero-interactions">
          <div className="hero-question-list">
            <div
              className="hero-question-row"
              role="group"
              aria-label="추천 질문"
            >
              {questions.map(({ label, answer }) => (
                <button
                  className="hero-question"
                  type="button"
                  key={label}
                  onClick={() => ask(label, answer)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              className="hero-question-row hero-question-row--links"
              role="group"
              aria-label="바로가기"
            >
              <Link href="#projects" className="hero-question">
                작업 보기
                <ArrowDown size={15} aria-hidden="true" />
              </Link>

              <Link
                href={profile.resumeUrl}
                className="hero-question"
                download
              >
                이력서
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <form className="hero-chat-input" onSubmit={submit}>
            <span aria-hidden="true">›_</span>

            <label
              className="sr-only"
              htmlFor="hero-question-input"
            >
              이가람에게 질문하기
            </label>

            <input
              id="hero-question-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onFocus={() => setExpanded(true)}
              placeholder="이가람에게 궁금한 점을 물어보세요"
              maxLength={200}
            />

            <button
              type="submit"
              aria-label="질문 보내기"
              disabled={!draft.trim()}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>

          <p className="hero-chat-note">
            경력기술서와 기술 사례를 바탕으로 준비한 답변입니다.
            직접 대화하려면{" "}
            <a href={`mailto:${profile.email}`}>
              이메일을 보내주세요.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
