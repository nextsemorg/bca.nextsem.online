"use client";

import React, { useState } from "react";
import { CheckCircle2, Power, RotateCcw, Sparkles } from "lucide-react";

interface HardwarePart {
  id: string;
  step: number;
  name: string;
  shortName: string;
  usage: string;
  color: string;
}

const HARDWARE_GALLERY = [
  {
    title: "1. Motherboard",
    usage: "Connects CPU, RAM, SSD, GPU & ports.",
    img: "/images/hardware/motherboard.jpg",
  },
  {
    title: "2. CPU + Cooler",
    usage: "Brain of PC + cooling fan.",
    img: "/images/hardware/cpu_cooler.jpg",
  },
  {
    title: "3. RAM & NVMe SSD",
    usage: "Fast app memory + permanent storage.",
    img: "/images/hardware/ram_ssd.jpg",
  },
  {
    title: "4. GPU & Power Supply (PSU)",
    usage: "Display graphics + safe DC power.",
    img: "/images/hardware/gpu_psu.jpg",
  },
];

const HARDWARE_PARTS: HardwarePart[] = [
  { id: "mobo", step: 1, name: "Motherboard", shortName: "Motherboard", usage: "Connects CPU, RAM, SSD, GPU & ports.", color: "#38bdf8" },
  { id: "cpu", step: 2, name: "CPU + Cooler", shortName: "CPU + Fan", usage: "Brain of PC; cooler stops overheating.", color: "#10b981" },
  { id: "ram", step: 3, name: "RAM Memory", shortName: "RAM", usage: "Fast workspace for open apps.", color: "#a855f7" },
  { id: "ssd", step: 4, name: "NVMe SSD", shortName: "SSD", usage: "Permanent storage for Windows 11 & files.", color: "#f59e0b" },
  { id: "gpu", step: 5, name: "Graphics (GPU)", shortName: "GPU", usage: "Renders display & 3D graphics to Monitor.", color: "#ec4899" },
  { id: "psu", step: 6, name: "PSU & Peripherals", shortName: "PSU + I/O", usage: "Supplies power; Monitor, Keyboard & Mouse.", color: "#22c55e" },
];

function PartIcon({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "mobo":
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="8" y="8" width="48" height="48" rx="6" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <rect x="18" y="16" width="16" height="16" rx="2" stroke={color} strokeWidth="2" />
          <line x1="40" y1="16" x2="40" y2="32" stroke={color} strokeWidth="2.5" />
          <line x1="46" y1="16" x2="46" y2="32" stroke={color} strokeWidth="2.5" />
          <rect x="16" y="40" width="28" height="5" rx="1.5" fill={color} fillOpacity="0.45" />
        </svg>
      );
    case "cpu":
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="18" y="18" width="28" height="28" rx="4" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <rect x="24" y="24" width="16" height="16" rx="2" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.5" />
          {[22, 28, 34, 40].map((p) => (
            <React.Fragment key={p}>
              <line x1={p} y1="11" x2={p} y2="18" stroke={color} strokeWidth="2" />
              <line x1={p} y1="46" x2={p} y2="53" stroke={color} strokeWidth="2" />
              <line x1="11" y1={p} x2="18" y2={p} stroke={color} strokeWidth="2" />
              <line x1="46" y1={p} x2="53" y2={p} stroke={color} strokeWidth="2" />
            </React.Fragment>
          ))}
        </svg>
      );
    case "ram":
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="8" y="20" width="48" height="22" rx="3" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          {[14, 24, 34, 44].map((x) => (
            <rect key={x} x={x} y="25" width="6" height="10" rx="1" fill={color} fillOpacity="0.6" />
          ))}
          <line x1="12" y1="44" x2="52" y2="44" stroke="#fbbf24" strokeWidth="3" strokeDasharray="3 2" />
        </svg>
      );
    case "ssd":
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="10" y="22" width="44" height="20" rx="3" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <rect x="20" y="27" width="12" height="10" rx="1.5" fill={color} fillOpacity="0.6" />
          <rect x="36" y="27" width="12" height="10" rx="1.5" stroke={color} strokeWidth="1.5" />
          <circle cx="14" cy="32" r="2.5" fill="#cbd5e1" />
        </svg>
      );
    case "gpu":
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="8" y="18" width="48" height="26" rx="4" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <circle cx="23" cy="31" r="8" stroke={color} strokeWidth="2" />
          <circle cx="43" cy="31" r="8" stroke={color} strokeWidth="2" />
          <circle cx="23" cy="31" r="2.5" fill={color} />
          <circle cx="43" cy="31" r="2.5" fill={color} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none">
          <rect x="10" y="14" width="44" height="36" rx="4" fill="#0f172a" stroke={color} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="10" stroke={color} strokeWidth="2" />
          <path d="M32 26v6l4 4" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function HardwareAssemblyLab({ notebookMode = false }: { notebookMode?: boolean }) {
  const [installed, setInstalled] = useState<Record<string, boolean>>({});
  const [poweredOn, setPoweredOn] = useState(false);

  const installedCount = HARDWARE_PARTS.filter((p) => installed[p.id]).length;
  const allInstalled = installedCount === HARDWARE_PARTS.length;

  const togglePart = (id: string) => {
    setInstalled((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) setPoweredOn(false);
      return next;
    });
  };

  const assembleAll = () => {
    const all: Record<string, boolean> = {};
    HARDWARE_PARTS.forEach((p) => (all[p.id] = true));
    setInstalled(all);
    setPoweredOn(true);
  };

  const resetAll = () => {
    setInstalled({});
    setPoweredOn(false);
  };

  const showPart = (id: string) => notebookMode || Boolean(installed[id]);
  const isSystemRunning = notebookMode || (allInstalled && poweredOn);

  return (
    <div className="space-y-5">
      {/* PART A: BIG VISUAL 3D HARDWARE GALLERY */}
      <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
            1. Meet Each Hardware Part (Visual Guide)
          </h2>
          <span className="text-xs font-mono font-bold text-emerald-500">3D HARDWARE</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {HARDWARE_GALLERY.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-44 sm:h-48 object-cover block"
              />
              <div className="p-3">
                <div className="text-sm font-extrabold text-slate-950 dark:text-white">{item.title}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{item.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PART B: INTERACTIVE PC ASSEMBLY DIAGRAM */}
      <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-emerald-500/40 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Builder
            </span>
            <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
              2. Assemble All Parts Into a Working PC
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={assembleAll}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              <Power className="w-3.5 h-3.5" />
              <span>Assemble &amp; Power ON</span>
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#060c18] border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="no-print lg:col-span-5 space-y-2">
            {HARDWARE_PARTS.map((part) => {
              const isOn = Boolean(installed[part.id]);
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => togglePart(part.id)}
                  className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    isOn
                      ? "bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200"
                      : "bg-slate-50 dark:bg-[#060c18] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500/50"
                  }`}
                >
                  <span>Step {part.step}: Install {part.shortName}</span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isOn ? "text-emerald-500" : "text-slate-400 opacity-40"}`} />
                </button>
              );
            })}

            <button
              type="button"
              disabled={!allInstalled}
              onClick={() => setPoweredOn((p) => !p)}
              className={`w-full min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-2 transition-all ${
                allInstalled
                  ? "bg-sky-600 hover:bg-sky-500 text-white cursor-pointer shadow-md"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed"
              }`}
            >
              <Power className="w-4 h-4" />
              <span>
                {allInstalled
                  ? poweredOn
                    ? "PC Running! (Power Off)"
                    : "Press Power Button (Boot PC!)"
                  : `Install All 6 Parts (${installedCount}/6)`}
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#040812] border border-slate-800 p-3 sm:p-4">
            <svg viewBox="0 0 640 340" className="w-full h-auto" role="img" aria-label="Full PC Assembly Diagram">
              <rect x="20" y="20" width="250" height="300" rx="14" fill="#0b1220" stroke="#334155" strokeWidth="3" />
              <text x="36" y="42" fill="#94a3b8" fontSize="12" fontWeight="700" fontFamily="monospace">PC CABINET (ATX)</text>

              <rect
                x="38" y="54" width="175" height="185" rx="8"
                fill={showPart("mobo") ? "#0f1e36" : "#070c16"}
                stroke={showPart("mobo") ? "#38bdf8" : "#1e293b"}
                strokeWidth="2.5"
                strokeDasharray={showPart("mobo") ? undefined : "5 4"}
              />
              <text x="48" y="72" fill={showPart("mobo") ? "#7dd3fc" : "#475569"} fontSize="10" fontWeight="700">MOTHERBOARD</text>

              <rect x="62" y="84" width="62" height="62" rx="8" fill={showPart("cpu") ? "#064e3b" : "#090f1c"} stroke={showPart("cpu") ? "#10b981" : "#334155"} strokeWidth="2.5" />
              <circle cx="93" cy="115" r="20" fill="none" stroke={showPart("cpu") ? "#34d399" : "#334155"} strokeWidth="2" />
              <text x="78" y="119" fill={showPart("cpu") ? "#ffffff" : "#64748b"} fontSize="10" fontWeight="800">CPU</text>

              <rect x="140" y="84" width="14" height="62" rx="2" fill={showPart("ram") ? "#7e22ce" : "#090f1c"} stroke={showPart("ram") ? "#c084fc" : "#334155"} strokeWidth="2" />
              <rect x="160" y="84" width="14" height="62" rx="2" fill={showPart("ram") ? "#7e22ce" : "#090f1c"} stroke={showPart("ram") ? "#c084fc" : "#334155"} strokeWidth="2" />
              <text x="142" y="160" fill={showPart("ram") ? "#d8b4fe" : "#64748b"} fontSize="9" fontWeight="700">RAM</text>

              <rect x="62" y="158" width="64" height="18" rx="3" fill={showPart("ssd") ? "#78350f" : "#090f1c"} stroke={showPart("ssd") ? "#fbbf24" : "#334155"} strokeWidth="2" />
              <text x="70" y="171" fill={showPart("ssd") ? "#fde68a" : "#64748b"} fontSize="9" fontWeight="800">NVMe SSD</text>

              <rect x="48" y="188" width="148" height="36" rx="6" fill={showPart("gpu") ? "#831843" : "#090f1c"} stroke={showPart("gpu") ? "#f472b6" : "#334155"} strokeWidth="2.5" />
              <text x="80" y="210" fill={showPart("gpu") ? "#fbcfe8" : "#64748b"} fontSize="10" fontWeight="800">GRAPHICS (GPU)</text>

              <rect x="38" y="252" width="212" height="50" rx="8" fill={showPart("psu") ? "#052e16" : "#090f1c"} stroke={showPart("psu") ? "#22c55e" : "#334155"} strokeWidth="2.5" />
              <text x="72" y="281" fill={showPart("psu") ? "#86efac" : "#64748b"} fontSize="11" fontWeight="800">PSU (POWER SUPPLY)</text>

              <path d="M270 206 H330" stroke={isSystemRunning ? "#22c55e" : "#334155"} strokeWidth="4" strokeDasharray={isSystemRunning ? undefined : "6 4"} />

              <rect x="330" y="40" width="285" height="185" rx="12" fill={isSystemRunning ? "#0b2447" : "#070b14"} stroke={isSystemRunning ? "#38bdf8" : "#334155"} strokeWidth="4" />
              <rect x="456" y="225" width="32" height="24" fill="#334155" />
              <rect x="422" y="247" width="100" height="8" rx="4" fill="#475569" />

              {isSystemRunning ? (
                <>
                  <rect x="352" y="64" width="240" height="135" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                  <text x="372" y="102" fill="#34d399" fontSize="14" fontWeight="900">✓ SYSTEM BOOTED!</text>
                  <text x="372" y="130" fill="#ffffff" fontSize="15" fontWeight="800">🪟 Windows 11 Ready</text>
                  <text x="372" y="156" fill="#94a3b8" fontSize="11">All 6 Hardware Parts Active</text>
                  <rect x="372" y="170" width="90" height="16" rx="4" fill="#04AA6D" />
                  <text x="387" y="182" fill="#ffffff" fontSize="10" fontWeight="800">Start Menu</text>
                </>
              ) : (
                <>
                  <text x="412" y="132" fill="#64748b" fontSize="13" fontWeight="800">MONITOR OFF</text>
                  <text x="372" y="154" fill="#475569" fontSize="11">Install all 6 parts &amp; press Power ON</text>
                </>
              )}

              <rect x="345" y="272" width="170" height="32" rx="6" fill={showPart("psu") ? "#1e293b" : "#090f1c"} stroke={showPart("psu") ? "#38bdf8" : "#334155"} strokeWidth="2" />
              <text x="385" y="292" fill={showPart("psu") ? "#e2e8f0" : "#64748b"} fontSize="11" fontWeight="700">KEYBOARD</text>
              <rect x="535" y="270" width="34" height="38" rx="14" fill={showPart("psu") ? "#1e293b" : "#090f1c"} stroke={showPart("psu") ? "#38bdf8" : "#334155"} strokeWidth="2" />
              <text x="541" y="322" fill="#94a3b8" fontSize="10" fontWeight="700">MOUSE</text>
            </svg>
          </div>
        </div>

        {/* FULL ASSEMBLED WORKING PC 3D GRAPHIC */}
        <div className={`rounded-2xl overflow-hidden border transition-all duration-300 ${isSystemRunning ? "border-emerald-500 shadow-lg shadow-emerald-500/15" : "border-slate-800 opacity-75"}`}>
          <img
            src="/images/hardware/full_pc_setup.jpg"
            alt="Full Assembled Working Windows 11 PC Setup"
            className="w-full max-h-80 object-cover block"
          />
          <div className="p-3 bg-[#060c18] flex items-center justify-between gap-2 text-xs">
            <span className="font-extrabold text-white">
              {isSystemRunning ? "✓ Full Working Windows 11 PC Ready!" : "Goal: Assemble all 6 parts to boot this complete Windows 11 PC"}
            </span>
            <span className="font-mono font-bold text-emerald-400">
              {installedCount}/6 PARTS
            </span>
          </div>
        </div>
      </section>

      {/* PART C: 3 MIND-BLOWING HARDWARE SECRETS */}
      <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-amber-500/30 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
            3. Hardware Secrets Most Students Don&apos;t Know
          </h2>
          <span className="text-xs font-mono font-bold text-amber-500">PRO SECRETS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
              1. The 512 GB → 476 GB Mystery
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
              SSD boxes count 1 GB = 1,000 MB, but Windows counts binary 1 GiB = 1,024 MiB — so 512 GB shows ~476 GB!
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
              2. Real Gold Inside Your PC
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
              RAM sticks and CPU pins use real 24K gold plating because gold never rusts and keeps signals super fast.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="text-sm font-extrabold text-amber-600 dark:text-amber-400">
              3. Why Thermal Paste Matters
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
              Smooth metal still has tiny air gaps; thermal paste fills them so CPU heat escapes into the fan instead of crashing!
            </p>
          </div>
        </div>
      </section>

      {/* PART D: REAL WINDOWS 11 SCREENSHOTS TO VERIFY YOUR OWN HARDWARE */}
      <section className="rounded-2xl bg-white dark:bg-[#0c1328] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base sm:text-lg font-black text-slate-950 dark:text-white">
            4. Verify Hardware on Your 🪟 Windows 11 PC
          </h2>
          <span className="text-xs font-mono font-bold text-emerald-500">LIVE WINDOWS 11</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
            <img
              src="/images/win11/lesson1_system_about.png"
              alt="Windows 11 Settings System About showing Storage, GPU, RAM, and CPU"
              className="w-full h-auto block"
            />
            <div className="p-3">
              <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                Win + X → System → About
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Check your CPU, Installed RAM, Graphics Card, and total Storage.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-[#060c18] border border-slate-200 dark:border-slate-800">
            <img
              src="/images/win11/lesson1_task_manager.png"
              alt="Windows 11 Task Manager Performance showing CPU, Memory, HDD, and NVMe SSD"
              className="w-full h-auto block"
            />
            <div className="p-3">
              <div className="text-sm font-extrabold text-slate-950 dark:text-white">
                Ctrl + Shift + Esc → Task Manager
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                See live CPU speed, RAM usage, and SSD (NVMe) vs HDD (SATA).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
