import React from "react";

const CHANNELS = [
  {
    ch: "CH.01",
    group: "방송기술",
    title: "방송 시스템 엔지니어링",
    desc: "라이브 방송과 중계 현장의 신호 흐름을 설계하고 운영합니다. 입력부터 출력까지, 전체 체인을 이해합니다.",
    tags: ["SDI", "IP 방송", "신호 라우팅"],
  },
  {
    ch: "CH.02",
    group: "방송기술",
    title: "라이브 프로덕션",
    desc: "다채널 중계와 실시간 스위칭, 현장 운영 경험을 바탕으로 라이브 환경의 복잡성을 다룹니다.",
    tags: ["멀티캠 중계", "스위칭", "PGM 운영"],
  },
  {
    ch: "CH.03",
    group: "방송기술",
    title: "방송 인프라 & 장비",
    desc: "방송 장비 도입 및 운영, 네트워크 기반 방송 시스템의 구성과 유지에 관여합니다.",
    tags: ["NDI", "네트워크 방송", "장비 운영"],
  },
  {
    ch: "CH.04",
    group: "AI 통합",
    title: "AI 기반 방송 자동화",
    desc: "반복 작업의 AI 자동화 가능성을 탐구합니다. 자막 생성, 클립 분류, 메타데이터 자동화를 연구합니다.",
    tags: ["Whisper", "OCR", "파이프라인 자동화"],
  },
  {
    ch: "CH.05",
    group: "AI 통합",
    title: "생성 AI & 콘텐츠",
    desc: "LLM과 이미지 생성 AI의 방송 콘텐츠 적용 가능성을 실험하고 기록합니다.",
    tags: ["LLM", "이미지 생성", "콘텐츠 AI"],
  },
  {
    ch: "CH.06",
    group: "AI 통합",
    title: "AI 연구 & 학습",
    desc: "최신 AI 기술을 방송 엔지니어의 관점에서 분석합니다. 현장에 실제로 쓸 수 있는 것을 찾습니다.",
    tags: ["AI 트렌드", "프롬프트 엔지니어링", "실험"],
  },
];

const GROUP_COLORS: Record<string, string> = {
  방송기술: "#FF2D2D",
  "AI 통합": "#FFB000",
};

export default function Expertise() {
  return (
    <section id="expertise" className="py-24 sm:py-32 px-5 sm:px-8 bg-ink">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="mb-14 sm:mb-18">
          <span
            className="text-xs text-amber tracking-[0.25em] uppercase mb-4 block"
            style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
          >
            CHANNELS
          </span>
          <h2
            className="text-phosphor font-bold leading-tight"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            전문 분야
          </h2>
        </div>

        {/* 채널 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHANNELS.map((ch) => {
            const accentColor = GROUP_COLORS[ch.group] ?? "#FF2D2D";
            return (
              <div
              key={ch.ch}
              className="channel-card group rounded-lg p-5 flex flex-col gap-4"
              style={
                { "--accent-border": `${accentColor}40` } as React.CSSProperties
              }
              >
                {/* 채널 번호 & 그룹 */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs tracking-widest"
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      color: accentColor,
                    }}
                  >
                    {ch.ch}
                  </span>
                  <span
                    className="text-xs text-mute px-2 py-0.5 rounded"
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      background: "#232830",
                    }}
                  >
                    {ch.group}
                  </span>
                </div>

                {/* 채널 타이틀 */}
                <h3
                  className="text-phosphor font-semibold leading-snug"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    fontSize: "1.0625rem",
                  }}
                >
                  {ch.title}
                </h3>

                {/* 설명 */}
                <p className="text-mute text-sm leading-relaxed flex-1">
                  {ch.desc}
                </p>

                {/* 태그 */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {ch.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded"
                      style={{
                        fontFamily: "var(--font-ibm-plex-mono)",
                        color: "#79828F",
                        background: "#0B0D10",
                        border: "1px solid #232830",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
