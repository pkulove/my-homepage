// ⚓ 피교욱 — 선박관리 공무감독 소개 페이지

const duties = [
  {
    no: "01",
    title: "정비·유지보수 계획",
    en: "Planned Maintenance",
    desc: "엔진, 발전기, 펌프 같은 주요 장비가 고장 나기 전에 미리 점검하고 교체하도록 정비 일정을 세우고 관리합니다.",
    icon: "gear",
  },
  {
    no: "02",
    title: "수리·드라이도크 감독",
    en: "Repair & Dry-docking",
    desc: "배를 조선소 도크에 올려 선체와 설비를 수리하는 공사를 계획하고, 현장에서 품질·일정·비용을 직접 감독합니다.",
    icon: "dock",
  },
  {
    no: "03",
    title: "선급·기국 검사 대응",
    en: "Class & Flag Surveys",
    desc: "선박이 국제 기준을 만족하는지 확인하는 선급·기국·항만국(PSC) 검사를 준비하고, 지적 사항 없이 통과하도록 이끕니다.",
    icon: "shield",
  },
  {
    no: "04",
    title: "안전·환경 규정 준수",
    en: "Safety & Compliance",
    desc: "ISM, MARPOL, SOLAS 등 국제 해사 규정에 맞게 선박을 운영해 사람과 바다를 함께 지킵니다.",
    icon: "wave",
  },
  {
    no: "05",
    title: "본선 기술 지원",
    en: "Technical Support",
    desc: "바다 위에서 문제가 생기면 선장·기관장과 소통하며 원인을 찾고, 부품과 기술자를 빠르게 연결해 해결합니다.",
    icon: "signal",
  },
  {
    no: "06",
    title: "예산·자재 관리",
    en: "Budget & Spares",
    desc: "선박 운영비와 수리비 예산을 세우고, 필요한 부품과 자재가 적시에 공급되도록 관리합니다.",
    icon: "chart",
  },
];

const flow = [
  { step: "계획", desc: "선박 상태 분석, 공사 항목과 예산 수립" },
  { step: "준비", desc: "조선소·업체 선정, 자재와 일정 확정" },
  { step: "현장 감독", desc: "도크 공사 품질·안전·공정 관리" },
  { step: "검사·시운전", desc: "선급 검사 통과와 장비 성능 확인" },
  { step: "출항", desc: "다시 바다로, 결과 보고와 개선" },
];

const principles = [
  { title: "안전이 먼저", desc: "어떤 일정과 비용도 선원의 안전보다 앞설 수 없습니다." },
  { title: "현장에 답이 있다", desc: "보고서보다 직접 배에 올라 눈으로 확인합니다." },
  { title: "멈추지 않는 배", desc: "문제를 미리 막아 배가 계획대로 항해하게 합니다." },
];

export default function Home() {
  return (
    <main className="flex-1 bg-[#07131f] text-slate-100">
      {/* ───── 상단 메뉴 ───── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#07131f]/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-[0.2em] text-sm">
            <Anchor className="h-5 w-5 text-[#c9a96e]" />
            PI KYOWOOK
          </a>
          <div className="hidden gap-8 text-sm text-slate-300 sm:flex">
            <a href="#about" className="hover:text-[#c9a96e] transition-colors">공무감독이란</a>
            <a href="#work" className="hover:text-[#c9a96e] transition-colors">하는 일</a>
            <a href="#flow" className="hover:text-[#c9a96e] transition-colors">일하는 방식</a>
            <a href="#life" className="hover:text-[#c9a96e] transition-colors">일상</a>
          </div>
        </nav>
      </header>

      {/* ───── 첫 화면 ───── */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
        {/* 밤바다 하늘 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,#1b3a5c_0%,#0b1d30_45%,#07131f_80%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />
        <Compass className="absolute -right-24 top-24 h-[520px] w-[520px] text-white/[0.04] spin-slow" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-40 pt-32">
          <p className="reveal mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-[#c9a96e]">
            <span className="h-px w-10 bg-[#c9a96e]" />
            MARINE TECHNICAL SUPERINTENDENT
          </p>
          <h1 className="reveal text-6xl font-bold tracking-tight sm:text-8xl">피교욱</h1>
          <p className="reveal mt-4 text-2xl font-light text-slate-300 sm:text-3xl">
            선박관리 <span className="font-semibold text-white">공무감독</span>
          </p>
          <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-slate-400">
            배가 바다 위에서 멈추지 않고, 안전하게 항해할 수 있도록
            <br className="hidden sm:block" />
            육지에서 기술로 선박을 책임지는 사람입니다.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-full bg-[#c9a96e] px-7 py-3 text-sm font-semibold text-[#07131f] transition hover:bg-[#d9bd88]"
            >
              하는 일 보기
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-[#c9a96e] hover:text-[#c9a96e]"
            >
              공무감독이란?
            </a>
          </div>
        </div>

        {/* 항해하는 배와 파도 */}
        <div className="absolute inset-x-0 bottom-0 h-56">
          <div className="ship-sail absolute bottom-[88px] w-[260px]">
            <Ship className="ship-bob w-full" />
          </div>
          <Waves />
        </div>
      </section>

      {/* ───── 공무감독이란 ───── */}
      <section id="about" className="relative bg-[#0b1d30] py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div className="fade-up">
            <SectionLabel>WHAT IS A SUPERINTENDENT</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              공무감독은
              <br />
              <span className="text-[#c9a96e]">배의 주치의</span>입니다
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-slate-300">
              공무감독(Technical Superintendent)은 선박관리회사에서 여러 척의 배를 맡아,
              선박이 언제나 최상의 상태로 운항하도록 <strong className="text-white">정비·수리·검사·예산</strong>을
              책임지는 육상의 기술 책임자입니다.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">
              사람이 정기적으로 건강검진을 받고 아프면 병원에 가듯,
              배도 꾸준한 관리와 치료가 필요합니다. 그 모든 과정을 계획하고 지휘하는 것이 제 일입니다.
            </p>
          </div>

          <div className="fade-up grid grid-cols-2 gap-4">
            <Stat big="24/7" label="바다 위 선박과 언제나 연결" />
            <Stat big="365" label="일 년 내내 이어지는 항해 관리" />
            <Stat big="1st" label="무엇보다 안전이 최우선" />
            <Stat big="0" label="목표는 사고·지적 사항 제로" />
          </div>
        </div>
      </section>

      {/* ───── 하는 일 ───── */}
      <section id="work" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="fade-up max-w-2xl">
            <SectionLabel>WHAT I DO</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">제가 하는 일</h2>
            <p className="mt-5 text-lg text-slate-400">
              한 척의 배가 안전하게 바다를 달리기까지, 보이지 않는 곳에서 이런 일들을 합니다.
            </p>
          </div>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {duties.map((d) => (
              <article
                key={d.no}
                className="fade-up group relative bg-[#07131f] p-8 transition-colors duration-300 hover:bg-[#0d2238]"
              >
                <div className="flex items-start justify-between">
                  <DutyIcon name={d.icon} className="h-10 w-10 text-[#c9a96e]" />
                  <span className="font-mono text-sm text-slate-600 group-hover:text-[#c9a96e]/60">{d.no}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{d.title}</h3>
                <p className="mt-1 text-xs tracking-[0.2em] text-slate-500 uppercase">{d.en}</p>
                <p className="mt-4 leading-relaxed text-slate-400">{d.desc}</p>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#c9a96e] transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 일하는 방식: 드라이도크 프로젝트 ───── */}
      <section id="flow" className="relative overflow-hidden bg-[#0b1d30] py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="fade-up max-w-2xl">
            <SectionLabel>HOW IT WORKS</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">드라이도크, 한 번의 항해</h2>
            <p className="mt-5 text-lg text-slate-400">
              몇 년에 한 번, 배는 바다에서 나와 조선소 도크에서 대수술을 받습니다.
              공무감독은 이 프로젝트의 처음부터 끝까지를 책임집니다.
            </p>
          </div>

          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-[#c9a96e] via-[#c9a96e]/40 to-transparent md:block" />
            {flow.map((f, i) => (
              <li key={f.step} className="fade-up relative">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a96e] bg-[#0b1d30] font-mono text-sm text-[#c9a96e]">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{f.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-24 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="fade-up rounded-2xl border border-white/10 bg-white/[0.02] p-8">
                <p className="text-3xl text-[#c9a96e]">“</p>
                <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── 일상 ───── */}
      <section id="life" className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="fade-up max-w-2xl">
            <SectionLabel>OFF DUTY</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">일을 마치면, 아빠</h2>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            <div className="fade-up relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c9a96e] to-[#9c7a45] p-10 text-[#07131f] lg:col-span-3">
              <Anchor className="absolute -bottom-10 -right-10 h-56 w-56 text-black/10" />
              <p className="text-sm font-semibold tracking-[0.3em]">FAMILY</p>
              <p className="relative mt-6 text-2xl font-semibold leading-relaxed sm:text-3xl">
                호랑이 마눌과 토끼 같은 아들이랑
                <br />
                즐거운 생활을 하고 있는 아빠입니다.
              </p>
              <div className="relative mt-8 flex gap-3 text-sm font-medium">
                <span className="rounded-full bg-black/10 px-4 py-1.5">🐯 아내</span>
                <span className="rounded-full bg-black/10 px-4 py-1.5">🐰 아들</span>
                <span className="rounded-full bg-black/10 px-4 py-1.5">⚓ 나</span>
              </div>
            </div>

            <div className="fade-up rounded-3xl border border-white/10 bg-[#0b1d30] p-10 lg:col-span-2">
              <Gamepad className="h-12 w-12 text-[#c9a96e]" />
              <p className="mt-6 text-sm font-semibold tracking-[0.3em] text-slate-500">HOBBY</p>
              <h3 className="mt-3 text-2xl font-semibold">컴퓨터 게임</h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                배를 돌보는 하루가 끝나면, 게임 속 세상을 항해합니다.
                전략을 세우고 문제를 푸는 즐거움은 일에서도 게임에서도 같습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── 마무리 ───── */}
      <footer className="relative overflow-hidden border-t border-white/5 bg-[#050e17]">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center">
          <Anchor className="h-10 w-10 text-[#c9a96e]" />
          <p className="mt-6 text-2xl font-semibold sm:text-3xl">오늘도 모든 배가 무사히 항해하기를.</p>
          <p className="mt-3 text-slate-500">Fair winds and following seas.</p>
          <p className="mt-14 text-xs tracking-[0.2em] text-slate-600">
            © 2026 PI KYOWOOK · MARINE TECHNICAL SUPERINTENDENT
          </p>
        </div>
      </footer>
    </main>
  );
}

/* ───────────────── 작은 부품들 ───────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-[#c9a96e]">
      <span className="h-px w-8 bg-[#c9a96e]" />
      {children}
    </p>
  );
}

function Stat({ big, label }: { big: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-[#c9a96e]/50">
      <p className="font-mono text-4xl font-bold text-[#c9a96e]">{big}</p>
      <p className="mt-3 text-sm leading-snug text-slate-400">{label}</p>
    </div>
  );
}

function Waves() {
  // 같은 모양을 두 번 이어 붙여서 끊김 없이 흘러가게 해요
  const path =
    "M0 40 C 150 10 350 70 600 40 C 850 10 1050 70 1200 40 L1200 120 L0 120 Z";
  return (
    <div className="absolute inset-x-0 bottom-0 h-40 overflow-hidden">
      {[
        { cls: "wave-slow", fill: "#12304d", bottom: "bottom-10", op: "opacity-70" },
        { cls: "wave-mid", fill: "#0e2740", bottom: "bottom-4", op: "opacity-90" },
        { cls: "wave-fast", fill: "#0b1d30", bottom: "bottom-0", op: "" },
      ].map((w) => (
        <svg
          key={w.cls}
          className={`absolute left-0 ${w.bottom} ${w.op} ${w.cls} h-28 w-[200%]`}
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d={path} fill={w.fill} />
          <path d={path} fill={w.fill} transform="translate(1200 0)" />
        </svg>
      ))}
    </div>
  );
}

function Ship({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 90" className={className} aria-hidden>
      {/* 선체 */}
      <path d="M8 58 L252 58 L232 84 L26 84 Z" fill="#0f2a44" stroke="#c9a96e" strokeWidth="1.2" />
      <path d="M14 66 L246 66" stroke="#c9a96e" strokeOpacity="0.5" strokeWidth="1" />
      {/* 컨테이너 */}
      {[30, 54, 78, 102, 126, 150].map((x, i) => (
        <g key={x}>
          <rect x={x} y="44" width="22" height="14" fill={["#1e4d73", "#2a5f88", "#c9a96e"][i % 3]} opacity="0.85" />
          <rect x={x} y="31" width="22" height="13" fill={["#2a5f88", "#c9a96e", "#1e4d73"][i % 3]} opacity="0.7" />
        </g>
      ))}
      {/* 선교 */}
      <rect x="186" y="26" width="40" height="32" fill="#16395a" stroke="#c9a96e" strokeWidth="1" />
      <rect x="182" y="22" width="48" height="6" fill="#c9a96e" />
      {[192, 202, 212].map((x) => (
        <rect key={x} x={x} y="32" width="6" height="5" fill="#fde68a" className="window-glow" />
      ))}
      {/* 굴뚝 */}
      <rect x="208" y="8" width="12" height="14" fill="#c9a96e" />
      <rect x="200" y="2" width="2" height="20" fill="#c9a96e" />
    </svg>
  );
}

function Anchor({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={className} aria-hidden>
      <circle cx="12" cy="5" r="2.2" />
      <path d="M12 7.2V21M7.5 11h9M4 14c0 4 3.6 7 8 7s8-3 8-7M4 14l-1.5 1.5M4 14l1.5 1.5M20 14l-1.5 1.5M20 14l1.5 1.5" />
    </svg>
  );
}

function Compass({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" className={className} aria-hidden>
      <circle cx="100" cy="100" r="96" strokeWidth="1" />
      <circle cx="100" cy="100" r="80" strokeWidth="0.6" />
      {Array.from({ length: 72 }).map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="4"
          x2="100"
          y2={i % 6 === 0 ? 16 : 10}
          strokeWidth={i % 6 === 0 ? 1.2 : 0.6}
          transform={`rotate(${i * 5} 100 100)`}
        />
      ))}
      <path d="M100 24 L110 100 L100 176 L90 100 Z" fill="currentColor" />
      <path d="M24 100 L100 92 L176 100 L100 108 Z" strokeWidth="1" />
    </svg>
  );
}

function Gamepad({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M6 8h12a4 4 0 0 1 4 4v2.5a3.5 3.5 0 0 1-6.2 2.2L14.5 15h-5l-1.3 1.7A3.5 3.5 0 0 1 2 14.5V12a4 4 0 0 1 4-4Z" />
      <path d="M7 11v3M5.5 12.5h3" />
      <circle cx="16" cy="11.5" r="0.6" fill="currentColor" />
      <circle cx="18" cy="13.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function DutyIcon({ name, className = "" }: { name: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
  switch (name) {
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
    case "dock":
      return (
        <svg {...common}>
          <path d="M3 14h18l-2 4H5l-2-4Z" />
          <path d="M8 14V9h6v5M10 9V6h2" />
          <path d="M2 21h20M4 21v-3M20 21v-3" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3Z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
    case "wave":
      return (
        <svg {...common}>
          <path d="M2 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
          <path d="M2 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
          <path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
        </svg>
      );
    case "signal":
      return (
        <svg {...common}>
          <path d="M12 12v9M9 21h6" />
          <circle cx="12" cy="10" r="2" />
          <path d="M7.8 5.8a6 6 0 0 0 0 8.4M16.2 5.8a6 6 0 0 1 0 8.4M5 3a10 10 0 0 0 0 14M19 3a10 10 0 0 1 0 14" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M3 21h18M6 17V11M11 17V7M16 17v-4M21 17V4" />
        </svg>
      );
  }
}
