"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { isTextUIPart } from "ai";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ======================================================
   UIMessage 텍스트 추출 헬퍼
   ====================================================== */
function getMessageText(message: UIMessage): string {
  return message.parts
    .filter(isTextUIPart)
    .map((p) => p.text)
    .join("");
}

/* ======================================================
   강아지 이미지 컴포넌트 (dog.png)
   ====================================================== */
function DogImage() {
  return (
    <Image
      src="/dog.png"
      alt="HSGonAI 강아지 어시스턴트"
      width={80}
      height={96}
      className="w-full h-full object-contain"
      draggable={false}
    />
  );
}

/* ======================================================
   메시지 버블
   ====================================================== */
function MessageBubble({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";
  const text = getMessageText(message);
  if (!text) return null;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className="max-w-[82%] rounded-xl px-3 py-2 text-sm leading-relaxed"
        style={{
          borderRadius: isUser
            ? "12px 12px 2px 12px"
            : "12px 12px 12px 2px",
          background: isUser ? "#FF2D2D" : "#1c2230",
          border: isUser ? "none" : "1px solid #232830",
          color: isUser ? "white" : "#F2F4F7",
        }}
      >
        {text}
      </div>
    </div>
  );
}

/* ======================================================
   로딩 점 애니메이션
   ====================================================== */
function ThinkingDots() {
  return (
    <div className="flex justify-start mb-2">
      <div
        className="rounded-xl px-4 py-3"
        style={{
          background: "#1c2230",
          border: "1px solid #232830",
          borderRadius: "12px 12px 12px 2px",
        }}
      >
        <span className="flex gap-1.5 items-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: "#79828F",
                animation: `dotPulse 1.2s ${i * 0.22}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

/* ======================================================
   메인 Chatbot 컴포넌트
   ====================================================== */
export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExcited, setIsExcited] = useState(false);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    messages: [
      {
        id: "welcome",
        role: "assistant" as const,
        parts: [
          {
            type: "text" as const,
            text: "안녕하세요! 🐾 방송기술이나 AI에 대해 궁금한 게 있으면 무엇이든 물어보세요!",
          },
        ],
      },
    ],
  });

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleDogClick = () => {
    setIsExcited(true);
    setIsOpen((v) => !v);
    setTimeout(() => setIsExcited(false), 900);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput("");
  };

  return (
    <div
      className="fixed bottom-6 right-6 flex flex-col items-end gap-3"
      style={{ zIndex: 200 }}
    >
      {/* 채팅 창 */}
      {isOpen && (
        <div
          className="flex flex-col rounded-xl overflow-hidden shadow-2xl"
          style={{
            width: "min(360px, calc(100vw - 2rem))",
            height: "min(500px, calc(100vh - 10rem))",
            background: "#0F1318",
            border: "1px solid #232830",
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
          }}
        >
          {/* 헤더 */}
          <div
            className="flex items-center justify-between px-4 py-3 flex-shrink-0"
            style={{
              background: "#14181F",
              borderBottom: "1px solid #232830",
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-full bg-tally blink-dot"
                aria-hidden="true"
              />
              <span
                className="text-sm font-semibold text-phosphor"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                HSG AI 어시스턴트
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-mute hover:text-phosphor transition-colors p-1 rounded"
              aria-label="채팅 창 닫기"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 2L12 12M12 2L2 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* 메시지 영역 */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <ThinkingDots />}
            <div ref={messagesEndRef} />
          </div>

          {/* 입력창 */}
          <form
            onSubmit={handleSend}
            className="flex gap-2 px-3 py-3 flex-shrink-0"
            style={{
              borderTop: "1px solid #232830",
              background: "#14181F",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="메시지를 입력하세요..."
              disabled={isLoading}
              className="flex-1 rounded-lg px-3 py-2 text-sm text-phosphor placeholder:text-mute focus:outline-none transition-colors"
              style={{
                background: "#0B0D10",
                border: "1px solid #232830",
                fontFamily:
                  '"Pretendard Variable", "Pretendard", system-ui, sans-serif',
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "#FF2D2D50")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "#232830")
              }
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-150"
              style={{
                background:
                  isLoading || !input.trim() ? "#232830" : "#FF2D2D",
                cursor:
                  isLoading || !input.trim() ? "not-allowed" : "pointer",
              }}
              aria-label="전송"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7h10M7 2l5 5-5 5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* 강아지 버튼 */}
      <div className="relative group">
        {/* 말풍선 — 닫혀 있을 때 hover 시 표시 */}
        {!isOpen && (
          <div
            className="absolute bottom-full right-2 mb-2 pointer-events-none"
            style={{ zIndex: 10 }}
          >
            <div
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-phosphor px-3 py-1.5 rounded-lg whitespace-nowrap"
              style={{
                background: "#14181F",
                border: "1px solid #232830",
                fontFamily: "var(--font-ibm-plex-mono)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
              }}
            >
              무엇이든 물어보세요!
            </div>
            <div
              className="absolute top-full right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{
                width: 0,
                height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderTop: "5px solid #232830",
              }}
              aria-hidden="true"
            />
          </div>
        )}

        {/* 강아지 */}
        <button
          onClick={handleDogClick}
          className={isExcited ? "dog-excited" : "dog-idle"}
          style={{
            width: "80px",
            height: "96px",
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "block",
          }}
          aria-label={isOpen ? "채팅 창 닫기" : "AI 어시스턴트 열기"}
        >
          <DogImage />
        </button>
      </div>
    </div>
  );
}
