"use client";

import { useState, useEffect, useCallback } from "react";

const NAV_LINKS = [
  { href: "#about", label: "소개" },
  { href: "#expertise", label: "전문 분야" },
  { href: "#now", label: "지금" },
  { href: "#contact", label: "연락처" },
];

function RunningTimecode() {
  const [tc, setTc] = useState("00:00:00:00");
  const [recVisible, setRecVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const FPS = 25;
    const frameMs = 1000 / FPS;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const totalFrames = Math.floor(elapsed / frameMs);
      const frames = totalFrames % FPS;
      const totalSecs = Math.floor(elapsed / 1000);
      const secs = totalSecs % 60;
      const mins = Math.floor(totalSecs / 60) % 60;
      const hrs = Math.floor(totalSecs / 3600) % 24;
      setTc(
        `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`
      );
      setRecVisible((v) => !v);
    }, 40);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 select-none" aria-label="러닝 타임코드">
      <span
        className="text-tally text-xs"
        style={{ opacity: recVisible ? 1 : 0.15, transition: "opacity 0.04s" }}
        aria-hidden="true"
      >
        ●
      </span>
      <span className="text-amber text-xs tracking-widest" style={{ fontFamily: "var(--font-ibm-plex-mono)" }}>
        REC&nbsp;{tc}
      </span>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 24);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(11, 13, 16, 0.92)"
          : "rgba(11, 13, 16, 0.6)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid #232830" : "1px solid transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
        {/* 로고 */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 group"
          aria-label="HSGonAI 홈"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-tally blink-dot"
            aria-hidden="true"
          />
          <span
            className="text-phosphor text-sm font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            HSG<span className="text-tally">on</span>AI
          </span>
        </a>

        {/* 데스크톱 네비 */}
        <ul className="hidden md:flex items-center gap-7" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-mute hover:text-phosphor text-sm transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* 오른쪽: 타임코드 + 모바일 메뉴 버튼 */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <RunningTimecode />
          </div>

          {/* 모바일 햄버거 */}
          <button
            className="md:hidden p-1.5 text-mute hover:text-phosphor transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* 모바일 드롭다운 */}
      {menuOpen && (
        <div
          className="md:hidden border-t border-border"
          style={{ background: "rgba(11, 13, 16, 0.97)" }}
        >
          <ul className="px-5 py-4 flex flex-col gap-4" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="text-mute hover:text-phosphor text-sm w-full text-left transition-colors duration-200"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2 border-t border-border">
              <RunningTimecode />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
