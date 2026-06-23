export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 bg-ink">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="mb-14 sm:mb-18">
          <span
            className="text-xs text-tally tracking-[0.25em] uppercase mb-4 block"
            style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
          >
            PROFILE
          </span>
          <h2
            className="text-phosphor font-bold leading-tight"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            방송 현장과 AI 사이
          </h2>
        </div>

        {/* 2단 레이아웃 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* 왼쪽: 텍스트 */}
          <div className="flex flex-col gap-6">
            <p className="text-phosphor leading-loose" style={{ fontSize: "1.0625rem" }}>
              방송기술 분야에서 일하면서 현장에서 직접 느끼는
              AI의 가능성을 탐구하고 있습니다. 수많은 신호가 교차하는
              부조정실에서, AI가 또 하나의 신호 레이어가 될 수 있다고
              생각했습니다.
            </p>
            <p className="text-mute leading-loose" style={{ fontSize: "1.0625rem" }}>
              방송 엔지니어로 쌓은 시스템 사고와 실시간 문제 해결 경험을
              바탕으로, 생성 AI와 자동화 기술이 방송 현장에 어떻게 적용될 수
              있는지 연구하고 기록합니다.
            </p>
            <p className="text-mute leading-loose" style={{ fontSize: "1.0625rem" }}>
              기술은 도구입니다. 방송을 더 잘 만들기 위해,
              그 도구를 제대로 이해하고 싶습니다.
            </p>

            {/* 키워드 태그 */}
            <div className="flex flex-wrap gap-2 mt-2">
              {[
                "방송 엔지니어링",
                "라이브 프로덕션",
                "생성 AI",
                "AI 자동화",
                "워크플로우 설계",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs text-mute border border-border rounded"
                  style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 오른쪽: 시그널 패널 */}
          <div
            className="rounded-lg p-6 flex flex-col gap-5"
            style={{
              background: "#14181F",
              border: "1px solid #232830",
            }}
          >
            {/* 패널 헤더 */}
            <div
              className="flex items-center justify-between pb-4 border-b border-border"
            >
              <span
                className="text-xs text-amber tracking-widest"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                SIGNAL MONITOR
              </span>
              <span
                className="text-xs text-mute"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                2CH
              </span>
            </div>

            {/* 신호 레벨 표시 */}
            {[
              { label: "방송기술", value: 92, color: "#FF2D2D" },
              { label: "라이브 프로덕션", value: 85, color: "#FF2D2D" },
              { label: "시스템 엔지니어링", value: 78, color: "#FFB000" },
              { label: "생성 AI 탐구", value: 58, color: "#FFB000" },
              { label: "AI 자동화 연구", value: 48, color: "#4E8DFF" },
              { label: "AI 워크플로우", value: 40, color: "#4E8DFF" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-mute">{item.label}</span>
                  <span
                    className="text-xs"
                    style={{
                      fontFamily: "var(--font-ibm-plex-mono)",
                      color: item.color,
                    }}
                  >
                    {item.value}
                  </span>
                </div>
                <div
                  className="w-full rounded-full overflow-hidden"
                  style={{ height: "3px", background: "#232830" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.value}%`,
                      background: item.color,
                      boxShadow: `0 0 6px ${item.color}60`,
                    }}
                  />
                </div>
              </div>
            ))}

            {/* 하단 상태 */}
            <div
              className="flex items-center justify-between pt-4 border-t border-border"
            >
              <span
                className="text-xs text-mute"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                STATUS
              </span>
              <span
                className="text-xs text-tally flex items-center gap-1.5"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-tally blink-dot" />
                ON AIR
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
