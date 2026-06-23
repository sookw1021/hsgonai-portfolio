export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="px-5 sm:px-8 py-8"
      style={{
        borderTop: "1px solid #232830",
        background: "#0B0D10",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        {/* 로고 */}
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full bg-tally"
            aria-hidden="true"
          />
          <span
            className="text-sm text-mute"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            HSG<span style={{ color: "#FF2D2D" }}>on</span>AI
          </span>
        </div>

        {/* 저작권 */}
        <p
          className="text-xs text-mute text-center"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          © {year}&nbsp;HSGonAI.&nbsp;방송기술 × AI
        </p>

        {/* 웹사이트 */}
        <a
          href="https://www.HSGonAI.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-mute hover:text-phosphor transition-colors duration-200"
          style={{ fontFamily: "var(--font-ibm-plex-mono)" }}
        >
          www.HSGonAI.com
        </a>
      </div>
    </footer>
  );
}
