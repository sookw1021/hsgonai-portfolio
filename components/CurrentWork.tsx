const ITEMS = [
  {
    tc: "TC.01",
    title: "AI 기반 자막·자동화 탐구",
    desc: "Whisper 등 음성인식 AI를 활용한 방송 자막 자동화 파이프라인을 연구하고 있습니다.",
    status: "진행 중",
    active: true,
  },
  {
    tc: "TC.02",
    title: "방송 AI 워크플로우 문서화",
    desc: "방송 현장에서 적용 가능한 AI 도구와 워크플로우를 정리하고 기록합니다.",
    status: "진행 중",
    active: true,
  },
  {
    tc: "TC.03",
    title: "HSGonAI 온라인 채널 운영",
    desc: "방송기술과 AI의 교차점에서 발견한 것들을 온라인 채널을 통해 공유합니다.",
    status: "진행 중",
    active: true,
  },
  {
    tc: "TC.04",
    title: "생성 AI 방송 적용 실험",
    desc: "LLM, 이미지 생성 AI 등 생성 AI 기술의 실제 방송 현장 적용 가능성을 실험합니다.",
    status: "탐색 중",
    active: false,
  },
  {
    tc: "TC.05",
    title: "IP 기반 방송 시스템 연구",
    desc: "NDI, SRT 등 IP 프로토콜 기반 방송 인프라와 AI의 결합 가능성을 살펴봅니다.",
    status: "탐색 중",
    active: false,
  },
];

export default function CurrentWork() {
  return (
    <section id="now" className="py-24 sm:py-32 px-5 sm:px-8 bg-ink">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="mb-14 sm:mb-18">
          <span
            className="text-xs text-tally tracking-[0.25em] uppercase mb-4 block"
            style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
          >
            NOW BROADCASTING
          </span>
          <h2
            className="text-phosphor font-bold leading-tight"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            지금 하고 있는 일
          </h2>
        </div>

        {/* 타임코드형 리스트 */}
        <div className="flex flex-col">
          {ITEMS.map((item, i) => (
            <div
              key={item.tc}
              className="group flex gap-5 sm:gap-8 py-6 transition-colors duration-200"
              style={{
                borderTop: i === 0 ? "1px solid #232830" : undefined,
                borderBottom: "1px solid #232830",
              }}
            >
              {/* 타임코드 */}
              <div
                className="flex-shrink-0 pt-0.5 w-14"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                <span
                  className="text-xs"
                  style={{ color: item.active ? "#FF2D2D" : "#79828F" }}
                >
                  {item.tc}
                </span>
              </div>

              {/* 컨텐츠 */}
              <div className="flex-1 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <h3
                    className="text-phosphor font-medium"
                    style={{
                      fontFamily: "var(--font-space-grotesk)",
                      fontSize: "1.0625rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-mute text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* 상태 배지 */}
                <div className="flex-shrink-0">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded"
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      color: item.active ? "#FF2D2D" : "#79828F",
                      background: item.active ? "#1A0505" : "#14181F",
                      border: `1px solid ${item.active ? "#7A1515" : "#232830"}`,
                    }}
                  >
                    {item.active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-tally blink-dot"
                        aria-hidden="true"
                      />
                    )}
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
