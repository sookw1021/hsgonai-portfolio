const LINKS = [
  {
    label: "웹사이트",
    value: "www.HSGonAI.com",
    href: "https://www.HSGonAI.com",
    mono: true,
  },
  {
    label: "이메일",
    value: "hello@HSGonAI.com",
    href: "mailto:hello@HSGonAI.com",
    mono: true,
  },
  {
    label: "YouTube",
    value: "@HSGonAI",
    href: "https://youtube.com/@HSGonAI",
    mono: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 bg-ink">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* 왼쪽: CTA */}
          <div className="flex flex-col gap-6">
            <span
              className="text-xs text-tally tracking-[0.25em] uppercase"
              style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
            >
              CONNECT
            </span>
            <h2
              className="text-phosphor font-bold leading-tight"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              연결하기
            </h2>
            <p className="text-mute leading-loose" style={{ fontSize: "1.0625rem" }}>
              방송기술과 AI, 두 영역이 교차하는 지점에 관심 있다면
              언제든지 연락 주세요. 협업, 질문, 대화 모두 환영합니다.
            </p>

            {/* 주요 웹사이트 CTA */}
            <a
              href="https://www.HSGonAI.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 group"
            >
              <span
                className="text-tally text-lg font-bold tracking-tight group-hover:underline"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                www.HSGonAI.com
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-tally -translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-1 transition-transform duration-200"
                aria-hidden="true"
              >
                <path
                  d="M3 13L13 3M13 3H6M13 3V10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* 오른쪽: 연락처 링크 패널 */}
          <div
            className="rounded-lg overflow-hidden"
            style={{ border: "1px solid #232830" }}
          >
            {/* 패널 헤더 */}
            <div
              className="px-5 py-3 flex items-center justify-between"
              style={{
                background: "#14181F",
                borderBottom: "1px solid #232830",
              }}
            >
              <span
                className="text-xs text-amber tracking-widest"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                CONTACT LIST
              </span>
              <span
                className="flex items-center gap-1.5 text-xs text-tally"
                style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-tally blink-dot" />
                LIVE
              </span>
            </div>

            {/* 링크 목록 */}
            <div style={{ background: "#0F1318" }}>
              {LINKS.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="flex items-center justify-between px-5 py-4 group transition-colors duration-200 hover:bg-panel-hover"
                  style={{
                    borderTop: i > 0 ? "1px solid #232830" : undefined,
                    textDecoration: "none",
                  }}
                >
                  <span className="text-sm text-mute group-hover:text-phosphor transition-colors duration-200">
                    {link.label}
                  </span>
                  <span
                    className="text-sm text-phosphor group-hover:text-tally transition-colors duration-200"
                    style={
                      link.mono
                        ? { fontFamily: "var(--font-ibm-plex-mono)", fontSize: "0.8125rem" }
                        : {}
                    }
                  >
                    {link.value}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
