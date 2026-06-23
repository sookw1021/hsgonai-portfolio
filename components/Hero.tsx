"use client";

import TallySign from "./TallySign";
import Waveform from "./Waveform";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#0B0D10" }}
    >
      {/* 배경 웨이브폼 */}
      <Waveform />

      {/* 미세 스캔라인 오버레이 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.015) 3px, rgba(255,255,255,0.015) 4px)",
        }}
        aria-hidden="true"
      />

      {/* 중앙 콘텐츠 */}
      <div className="relative z-10 flex flex-col items-center text-center px-5 gap-8 sm:gap-10">
        {/* 채널 레이블 */}
        <div
          className="flex items-center gap-3 text-xs tracking-[0.2em] text-mute uppercase"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          <span
            className="h-px w-8 bg-border"
            aria-hidden="true"
          />
          CH.00&nbsp;&nbsp;HSG_AI
          <span
            className="h-px w-8 bg-border"
            aria-hidden="true"
          />
        </div>

        {/* ON AI 탤리 사인 — 시그니처 */}
        <TallySign />

        {/* 이름 & 태그라인 */}
        <div className="flex flex-col items-center gap-4">
          <h1
            className="font-display text-phosphor font-bold leading-tight"
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontFamily: "var(--font-space-grotesk)",
              letterSpacing: "-0.03em",
            }}
          >
            방송기술 × AI
          </h1>

          <p
            className="text-mute max-w-md leading-relaxed"
            style={{ fontSize: "clamp(0.95rem, 2vw, 1.125rem)" }}
          >
            방송이 송출되는 그 순간에, AI를 더합니다.
          </p>
        </div>

        {/* CTA 버튼 */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group flex items-center gap-2.5 text-sm text-mute hover:text-phosphor transition-colors duration-200"
        >
          <span>더 알아보기</span>
          <span
            className="w-6 h-px bg-mute group-hover:bg-tally group-hover:w-8 transition-all duration-300"
            aria-hidden="true"
          />
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="text-mute group-hover:text-tally transition-colors duration-200"
            aria-hidden="true"
          >
            <path
              d="M7 2v10M2 7l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      {/* 하단 좌측 — 채널 정보 */}
      <div
        className="absolute bottom-6 left-6 hidden sm:flex flex-col gap-1"
        aria-hidden="true"
      >
        <span
          className="text-xs text-mute tracking-widest"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          www.HSGonAI.com
        </span>
      </div>

      {/* 하단 우측 — 포맷 정보 */}
      <div
        className="absolute bottom-6 right-6 hidden sm:flex flex-col items-end gap-1"
        aria-hidden="true"
      >
        <span
          className="text-xs text-mute tracking-widest"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          UHD&nbsp;25P&nbsp;·&nbsp;PCM&nbsp;48kHz
        </span>
      </div>
    </section>
  );
}
