"use client";

import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";

import {
  type Answer,
  featuredQuestions as questions,
  findAnswer,
  getFollowUpQuestions,
} from "@/data/hero-qa";

export type Message = Answer & {
  id: number;
  role: "visitor" | "garam";
};

export function useHeroChat() {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingId, setTypingId] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  const [thinking, setThinking] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const busy = typingId !== null;
  const stickToBottom = useRef(true);
  const conversationRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextMessageId = useRef(0);

  const reset = useCallback(() => {
    setExpanded(false);
    setHasScrolled(false);
    setDraft("");
    setMessages([]);
    setThinking(false);
    setTypingId(null);
    setVisibleCount(0);
    stickToBottom.current = true;
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!expanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;

      event.preventDefault();
      reset();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded, reset]);

  useEffect(() => {
    if (typingId === null) return;

    const answer = messages.find((message) => message.id === typingId);

    if (!answer) return;

    const length = Array.from(answer.text).length;
    let count = 0;

    let timer: number | undefined;
    const delay = window.setTimeout(() => {
      setThinking(false);
      timer = window.setInterval(() => {
        count = Math.min(count + 3, length);
        setVisibleCount(count);

        if (count >= length) {
          window.clearInterval(timer);
          setTypingId(null);
        }
      }, 24);
    }, 650);

    return () => {
      window.clearTimeout(delay);
      window.clearInterval(timer);
    };
  }, [typingId, messages]);

  useEffect(() => {
    if (!expanded || !conversationRef.current) return;

    const conversation = conversationRef.current;

    if (stickToBottom.current) conversation.scrollTop = conversation.scrollHeight;
  }, [expanded, messages]);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (!expanded || !conversation || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      if (stickToBottom.current) conversation.scrollTop = conversation.scrollHeight;
    });
    observer.observe(conversation);
    return () => observer.disconnect();
  }, [expanded]);

  function onConversationScroll() {
    const node = conversationRef.current;
    if (!node) return;
    stickToBottom.current = node.scrollHeight - node.scrollTop - node.clientHeight < 64;
    setHasScrolled(node.scrollTop > 8);
  }

  function ask(question: string, answer: Answer = findAnswer(question)) {
    if (busy) return;
    stickToBottom.current = true;
    const visitorId = ++nextMessageId.current;
    const answerId = ++nextMessageId.current;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setExpanded(true);
    setDraft("");
    setVisibleCount(0);
    setThinking(!reduceMotion);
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

  const lastAnswer = messages.filter((message) => message.role === "garam").at(-1);
  const suggestions =
    expanded && lastAnswer
      ? getFollowUpQuestions(
          lastAnswer,
          messages.filter((message) => message.role === "garam"),
        )
      : questions;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const question = draft.trim();

    if (!question) return;

    ask(question);
  }

  return {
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
  };
}
