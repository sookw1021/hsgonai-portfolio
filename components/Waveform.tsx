"use client";

/* 수동으로 지정한 파형 높이 — 하이드레이션 불일치 없음 */
const HEIGHTS = [
  28, 52, 70, 42, 85, 60, 38, 75, 55, 64, 80, 33, 90, 48, 68,
  44, 58, 78, 32, 54, 72, 40, 62, 83, 50, 30, 69, 88, 46, 61,
  36, 76,
];

/* 각 바의 애니메이션 지속시간과 딜레이 */
const ANIM_PARAMS = [
  { dur: 1.1, delay: 0.0 }, { dur: 0.9, delay: 0.2 }, { dur: 1.3, delay: 0.1 },
  { dur: 0.8, delay: 0.4 }, { dur: 1.0, delay: 0.0 }, { dur: 1.4, delay: 0.3 },
  { dur: 0.9, delay: 0.5 }, { dur: 1.2, delay: 0.1 }, { dur: 1.0, delay: 0.6 },
  { dur: 0.8, delay: 0.2 }, { dur: 1.3, delay: 0.0 }, { dur: 1.1, delay: 0.4 },
  { dur: 0.7, delay: 0.3 }, { dur: 1.2, delay: 0.5 }, { dur: 0.9, delay: 0.0 },
  { dur: 1.0, delay: 0.2 }, { dur: 1.4, delay: 0.1 }, { dur: 0.8, delay: 0.6 },
  { dur: 1.1, delay: 0.3 }, { dur: 0.9, delay: 0.4 }, { dur: 1.3, delay: 0.0 },
  { dur: 1.0, delay: 0.5 }, { dur: 0.8, delay: 0.2 }, { dur: 1.2, delay: 0.1 },
  { dur: 0.9, delay: 0.3 }, { dur: 1.1, delay: 0.4 }, { dur: 1.3, delay: 0.0 },
  { dur: 0.7, delay: 0.6 }, { dur: 1.0, delay: 0.2 }, { dur: 1.4, delay: 0.3 },
  { dur: 0.9, delay: 0.1 }, { dur: 1.2, delay: 0.5 },
];

export default function Waveform() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center gap-px overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {HEIGHTS.map((h, i) => {
        const { dur, delay } = ANIM_PARAMS[i] ?? { dur: 1.0, delay: 0 };
        return (
          <div
            key={i}
            className="wave-bar rounded-sm flex-shrink-0"
            style={{
              width: "3px",
              height: `${h}%`,
              maxHeight: "60%",
              background:
                "linear-gradient(to top, #FF2D2D18, #FF2D2D08)",
              transformOrigin: "center",
              animation: `waveBar ${dur}s ${delay}s ease-in-out infinite alternate`,
            }}
          />
        );
      })}
    </div>
  );
}
