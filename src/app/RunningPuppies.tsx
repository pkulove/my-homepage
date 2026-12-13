// 🐶 배경에서 뛰어노는 강아지들 (그림은 SVG 코드로 직접 그렸어요)
import type { CSSProperties } from "react";

type PuppyColors = { body: string; ear: string; snout: string; collar: string };

// 강아지 한 마리 그림 (오른쪽을 보고 달리는 모습)
function Puppy({ colors }: { colors: PuppyColors }) {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
      {/* 꼬리 */}
      <path
        className="pup-tail"
        d="M26 46 Q10 38 12 24"
        stroke={colors.body}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* 뒷다리 */}
      <rect className="pup-leg" x="30" y="56" width="8" height="24" rx="4" fill={colors.ear} />
      <rect className="pup-leg pup-leg-b" x="40" y="56" width="8" height="24" rx="4" fill={colors.body} />
      {/* 앞다리 */}
      <rect className="pup-leg pup-leg-b" x="68" y="56" width="8" height="24" rx="4" fill={colors.ear} />
      <rect className="pup-leg" x="78" y="56" width="8" height="24" rx="4" fill={colors.body} />
      {/* 몸통 */}
      <ellipse cx="56" cy="50" rx="33" ry="18" fill={colors.body} />
      {/* 목걸이 */}
      <rect x="78" y="40" width="7" height="20" rx="3" fill={colors.collar} transform="rotate(-15 81 50)" />
      {/* 머리 */}
      <circle cx="92" cy="34" r="18" fill={colors.body} />
      {/* 귀 */}
      <ellipse cx="84" cy="30" rx="7" ry="13" fill={colors.ear} transform="rotate(20 84 30)" />
      {/* 주둥이 */}
      <ellipse cx="106" cy="40" rx="10" ry="8" fill={colors.snout} />
      <circle cx="114" cy="36" r="3.5" fill="#2b2b2b" />
      {/* 혀 */}
      <ellipse cx="106" cy="49" rx="3.5" ry="4.5" fill="#ff8fa3" />
      {/* 눈 */}
      <circle cx="97" cy="28" r="3" fill="#2b2b2b" />
      <circle cx="98" cy="27" r="1" fill="#ffffff" />
      {/* 볼터치 */}
      <circle cx="99" cy="40" r="3.5" fill="#ffb3c1" opacity="0.7" />
    </svg>
  );
}

// 뛰어다니는 강아지들의 목록: 색깔, 크기, 위치, 빠르기를 바꿀 수 있어요
const puppies = [
  { colors: { body: "#e8b77a", ear: "#b9783f", snout: "#fbe3c4", collar: "#3b82f6" }, size: 110, bottom: 6, speed: 13, delay: -2 },
  { colors: { body: "#f4f4f4", ear: "#a3adb8", snout: "#ffffff", collar: "#ef4444" }, size: 80, bottom: 16, speed: 17, delay: -9 },
  { colors: { body: "#a86b3c", ear: "#6b3f1f", snout: "#e2b98c", collar: "#facc15" }, size: 95, bottom: 2, speed: 11, delay: -6 },
  { colors: { body: "#ffd8a8", ear: "#e09f5a", snout: "#fff4e6", collar: "#0ea5e9" }, size: 70, bottom: 20, speed: 20, delay: -14 },
];

// 하늘에 떠다니는 구름들
const clouds = [
  { top: 8, width: 140, speed: 60, delay: -10 },
  { top: 22, width: 90, speed: 45, delay: -30 },
  { top: 38, width: 120, speed: 75, delay: -50 },
];

export default function RunningPuppies() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-sky-300 via-sky-100 to-white">
      {/* 따뜻한 햇살 */}
      <div className="sun absolute -top-10 -right-10 h-48 w-48 rounded-full bg-amber-200 sm:h-64 sm:w-64" />

      {/* 구름 */}
      {clouds.map((c, i) => (
        <div
          key={i}
          className="cloud absolute"
          style={{ top: `${c.top}%`, width: c.width, "--speed": `${c.speed}s`, "--delay": `${c.delay}s` } as CSSProperties}
        >
          <div className="h-10 rounded-full bg-white/90 shadow-sm" />
          <div className="absolute -top-5 left-1/4 h-12 w-1/2 rounded-full bg-white/90" />
        </div>
      ))}

      {/* 잔디 언덕 */}
      <svg className="absolute bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 Q360 10 720 60 T1440 50 V160 H0 Z" fill="#bbf7d0" />
        <path d="M0 100 Q400 60 800 100 T1440 90 V160 H0 Z" fill="#86efac" />
      </svg>

      {/* 강아지들 */}
      {puppies.map((p, i) => (
        <div
          key={i}
          className="pup-run absolute"
          style={{
            bottom: `${p.bottom}%`,
            width: p.size,
            height: p.size * 0.75,
            "--speed": `${p.speed}s`,
            "--delay": `${p.delay}s`,
          } as CSSProperties}
        >
          <div className="pup-bounce h-full w-full">
            <Puppy colors={p.colors} />
          </div>
        </div>
      ))}
    </div>
  );
}
