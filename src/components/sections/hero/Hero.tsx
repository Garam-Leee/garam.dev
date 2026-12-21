"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { profile } from "@/data/profile";
import type { ProjectSummary } from "@/types/project";

import { HeroAnswerText } from "./HeroAnswerText";
import { useHeroChat } from "./useHeroChat";

import "@/styles/hero.css";

export default function Hero({ projects }: { projects: ProjectSummary[] }) {
  const {
    expanded,
    draft,
    setDraft,
    messages,
    typingId,
    visibleCount,
    thinking,
    busy,
    hasScrolled,
    conversationRef,
    inputRef,
    reset,
    ask,
    suggestions,
    submit,
    onConversationScroll,
  } = useHeroChat();

  return (
    <section
      id="hero"
      className={`hero-section hero-introduction${expanded ? " is-expanded" : ""}`}
    >
      <div className="hero-introduction-inner">
        {!expanded ? (
          <div className="hero-introduction-heading">
            <span className="hero-profile" aria-hidden="true">
              <Image src="/garam-chat-avatar.webp" alt="" width={72} height={72} priority />
              <span className="hero-profile-status" />
            </span>

            <div className="hero-heading-copy">
              <h1 lang="en">
                <span className="hero-headline-line">
                  I&apos;m <span className="hero-name">Garam Lee</span> — based in Seoul.
                </span>

                <span className="hero-headline-line">
                  I make complex services feel <em>clear and reliable.</em>
                </span>
              </h1>

              <p>웹툰·헬스케어·운영 도구에서 구조를 설계하고 성능과 안정성을 개선해왔습니다.</p>
            </div>
          </div>
        ) : (
          <div className="hero-chat-panel">
            <div className="hero-conversation-toolbar">
              <button type="button" className="hero-question" onClick={reset}>
                <Plus size={15} aria-hidden="true" /> 새 대화
              </button>
            </div>
            <div
              className={`hero-conversation${hasScrolled ? " hero-conversation--scrolled" : ""}`}
              ref={conversationRef}
              data-lenis-prevent
              role="log"
              tabIndex={0}
              onScroll={onConversationScroll}
              aria-live="polite"
              aria-busy={busy}
              aria-label="이가람에 대한 질문과 답변"
            >
              {messages.map((message) => {
                const isTyping = message.id === typingId;
                const isComplete = !isTyping;
                const project = projects.find((item) => message.href === `/projects/${item.slug}`);

                return (
                  <div className={`hero-message hero-message-${message.role}`} key={message.id}>
                    {message.role === "garam" && (
                      <span className="hero-avatar" aria-hidden="true">
                        <Image src="/garam-chat-avatar.webp" alt="" width={36} height={36} />
                      </span>
                    )}

                    <div className="hero-bubble">
                      <div className="hero-answer-copy">
                        {isTyping && thinking && (
                          <span className="hero-thinking hero-thinking-overlay" role="status">
                            <span className="hero-thinking-spinner" aria-hidden="true" />
                            <span>Thinking</span>
                          </span>
                        )}
                        {isTyping ? (
                          <div className="hero-stream-layout" aria-hidden="true">
                            <div className="hero-reserved-text">
                              <HeroAnswerText
                                text={message.text}
                                emphasize={message.role === "garam"}
                              />
                            </div>
                            {!thinking && (
                              <div className="hero-stream-overlay">
                                <HeroAnswerText
                                  text={message.text}
                                  visibleCount={visibleCount}
                                  emphasize
                                />
                              </div>
                            )}
                          </div>
                        ) : (
                          <div>
                            <HeroAnswerText
                              text={message.text}
                              emphasize={message.role === "garam"}
                            />
                          </div>
                        )}
                      </div>

                      {message.href && (
                        <Link
                          href={message.href}
                          className={`hero-answer-link${project ? " hero-answer-card" : ""}${isComplete ? "" : " hero-reserved-text"}`}
                          tabIndex={isComplete ? undefined : -1}
                          aria-hidden={!isComplete || undefined}
                        >
                          {project ? (
                            <span className="hero-project-copy">
                              <span className="hero-project-label">관련 기술 사례</span>
                              <span className="hero-project-title">{project.title}</span>
                              <span className="hero-project-description">
                                {project.description}
                              </span>
                              <span className="hero-project-tags">
                                {project.tools.slice(0, 3).map((tool) => (
                                  <span key={tool}>{tool}</span>
                                ))}
                              </span>
                            </span>
                          ) : (
                            <span>{message.link ?? "자세히 보기"}</span>
                          )}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="hero-interactions">
          <div className="hero-question-list">
            <div
              className="hero-question-row"
              role="group"
              aria-label={expanded ? "후속 질문" : "추천 질문"}
              data-lenis-prevent={expanded ? true : undefined}
            >
              {(!expanded || !busy ? suggestions : []).map(({ label, answer }) => (
                <button
                  className="hero-question"
                  type="button"
                  key={label}
                  disabled={busy}
                  onClick={() => ask(label, answer)}
                >
                  {label}
                </button>
              ))}
            </div>

            {!expanded && (
              <div
                className="hero-question-row hero-question-row--links"
                role="group"
                aria-label="바로가기"
              >
                <Link href="#projects" className="hero-question">
                  작업 보기
                  <ArrowDown size={15} aria-hidden="true" />
                </Link>

                <Link href={profile.resumeUrl} className="hero-question" download>
                  이력서
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <form className="hero-chat-input" onSubmit={submit}>
            <span aria-hidden="true">›_</span>

            <label className="sr-only" htmlFor="hero-question-input">
              이가람에게 질문하기
            </label>

            <input
              id="hero-question-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="이가람에게 궁금한 점을 물어보세요"
              maxLength={200}
            />

            <button type="submit" aria-label="질문 보내기" disabled={busy || !draft.trim()}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </form>

          <p className="hero-chat-note">
            경력기술서와 기술 사례를 바탕으로 준비한 답변입니다. 직접 대화하려면{" "}
            <a href={`mailto:${profile.email}`}>이메일을 보내주세요.</a>
          </p>
        </div>
      </div>
    </section>
  );
}
