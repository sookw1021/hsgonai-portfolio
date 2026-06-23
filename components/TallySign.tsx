"use client";

import { useEffect, useState } from "react";

export default function TallySign() {
  const [state, setState] = useState<"init" | "live">("init");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setState("live");
      return;
    }

    const t = setTimeout(() => setState("live"), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`relative inline-flex items-center gap-4 px-8 py-4 rounded border border-tally ${
        state === "init" ? "tally-sign-init" : "tally-sign-live"
      }`}
      style={{
        background:
          "linear-gradient(135deg, #130505 0%, #0F0000 50%, #130505 100%)",
      }}
      role="img"
      aria-label="ON AI — 방송 중"
    >
      {/* 왼쪽 LED */}
      <span
        className="w-3 h-3 rounded-full bg-tally flex-shrink-0"
        style={{
          boxShadow: "0 0 8px #FF2D2D, 0 0 16px #FF2D2D60",
        }}
        aria-hidden="true"
      />

      {/* ON AI 텍스트 */}
      <span
        className="text-tally font-bold tracking-[0.35em] uppercase select-none leading-none"
        style={{
          fontFamily: "var(--font-space-grotesk)",
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          textShadow:
            "0 0 10px #FF2D2D, 0 0 20px #FF2D2D80, 0 0 40px #FF2D2D40",
        }}
      >
        ON&nbsp;AI
      </span>

      {/* 오른쪽 LED */}
      <span
        className="w-3 h-3 rounded-full bg-tally flex-shrink-0"
        style={{
          boxShadow: "0 0 8px #FF2D2D, 0 0 16px #FF2D2D60",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
