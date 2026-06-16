"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Check, Cpu, TrendingUp, Search } from "lucide-react";

interface ProjectVisualProps {
  title: string;
}

export function ProjectVisual({ title }: ProjectVisualProps) {
  const isAI = title.toLowerCase().includes("resume");
  const isDevOps = title.toLowerCase().includes("devops");
  const isFinance = title.toLowerCase().includes("finance");

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center transition-colors duration-300"
      style={{ background: "var(--bg-secondary)" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,rgba(193,120,57,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(193,120,57,0.12)_1px,transparent_1px)] bg-[size:20px_20px]" />

      {isAI && <AIAnalyzerVisual isHovered={isHovered} />}
      {isDevOps && <DevOpsMonitorVisual isHovered={isHovered} />}
      {isFinance && <FinanceTrackerVisual isHovered={isHovered} />}
    </div>
  );
}

function AIAnalyzerVisual({ isHovered }: { isHovered: boolean }) {
  const [scanState, setScanState] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanState((prev) => (prev + 1) % 4);
    }, isHovered ? 1200 : 2200);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="relative w-full h-full flex items-center justify-center px-6 py-4">
      <div className="w-[180px] h-[110px] rounded-lg border border-[var(--line)] p-3 flex flex-col justify-between shadow-quiet relative overflow-hidden"
        style={{ background: "rgba(255,255,255,0.6)" }}
      >
        {/* Scanning bar */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{
            duration: isHovered ? 1.5 : 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-x-0 h-0.5 z-10"
          style={{
            background: "var(--accent)",
            boxShadow: "0 0 12px var(--accent)",
          }}
        />

        <div className="space-y-1.5">
          <div className="h-2 w-12 rounded" style={{ background: "rgba(193,120,57,0.3)" }} />
          <div className="h-1.5 w-full rounded bg-[var(--line)]" />
          <div className="h-1.5 w-5/6 rounded bg-[var(--line)]" />

          <div className="flex gap-1 pt-1.5 flex-wrap">
            <span className={`h-2.5 w-8 rounded transition-colors duration-500 ${scanState >= 1 ? "border border-[var(--accent)]" : ""}`} style={{ background: scanState >= 1 ? "rgba(193,120,57,0.12)" : "rgba(0,0,0,0.03)" }} />
            <span className={`h-2.5 w-10 rounded transition-colors duration-500 ${scanState >= 2 ? "border border-[var(--accent)]" : ""}`} style={{ background: scanState >= 2 ? "rgba(193,120,57,0.12)" : "rgba(0,0,0,0.03)" }} />
            <span className={`h-2.5 w-6 rounded transition-colors duration-500 ${scanState >= 3 ? "border border-[var(--accent)]" : ""}`} style={{ background: scanState >= 3 ? "rgba(193,120,57,0.12)" : "rgba(0,0,0,0.03)" }} />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] pt-2 mt-1">
          <span className="text-[8px] font-semibold text-[var(--muted)] uppercase tracking-wider">ATS Score</span>
          <motion.span
            animate={{ scale: isHovered ? [1, 1.15, 1] : 1 }}
            transition={{ duration: 0.5 }}
            className="text-[9px] font-bold text-[var(--accent)]"
          >
            {scanState === 0 ? "82%" : scanState === 1 ? "89%" : scanState === 2 ? "94%" : "97%"}
          </motion.span>
        </div>
      </div>

      <motion.div
        animate={{ y: isHovered ? -5 : 0 }}
        className="absolute right-4 top-4 border border-[var(--line)] rounded px-1.5 py-0.5 text-[8px] font-medium text-[var(--accent)] flex items-center gap-1 shadow-quiet"
        style={{ background: "rgba(193,120,57,0.08)" }}
      >
        <Check size={8} /> Optimized
      </motion.div>

      <motion.div
        animate={{ y: isHovered ? 5 : 0 }}
        className="absolute left-4 bottom-4 border border-[var(--accent)] rounded px-1.5 py-0.5 text-[8px] font-medium text-[var(--accent)] flex items-center gap-1 shadow-quiet"
        style={{ background: "rgba(193,120,57,0.1)" }}
      >
        <Search size={8} /> Matched
      </motion.div>
    </div>
  );
}

function DevOpsMonitorVisual({ isHovered }: { isHovered: boolean }) {
  const [logs, setLogs] = useState<string[]>([
    "GET /api/v1/health 200 OK",
    "Deployment triggered: v2.4.0",
    "CPU usage: 14% | RAM: 42%",
  ]);

  useEffect(() => {
    const pool = [
      "GET /api/v1/users 200 OK",
      "POST /api/v1/auth/login 201",
      "Redis connected [cached]",
      "DB Pool: 8/20 active",
      "Metrics → CloudWatch",
      "Container swarm healthy",
    ];

    const interval = setInterval(() => {
      setLogs((prev) => {
        const next = [...prev.slice(1)];
        next.push(pool[Math.floor(Math.random() * pool.length)]);
        return next;
      });
    }, isHovered ? 800 : 2200);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
      <div className="w-[220px] h-[120px] rounded-lg border border-[var(--line)] p-2.5 flex flex-col justify-between shadow-quiet"
        style={{ background: "#0a0908" }}
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-1">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
          </div>
          <div className="text-[7px] font-mono text-white/40 flex items-center gap-1">
            <Cpu size={7} /> node-01
          </div>
        </div>

        <div className="relative h-12 w-full mt-1.5 overflow-hidden bg-white/5 rounded border border-white/5 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            <motion.path
              d="M0 15 Q 12 3, 24 15 T 48 15 T 72 15 T 100 12"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.2"
              animate={{
                d: isHovered
                  ? [
                      "M0 15 Q 10 2, 20 20 T 40 5 T 60 25 T 80 10 T 100 15",
                      "M0 15 Q 15 25, 30 5 T 60 25 T 90 2 T 100 15",
                      "M0 15 Q 10 2, 20 20 T 40 5 T 60 25 T 80 10 T 100 15",
                    ]
                  : [
                      "M0 15 Q 12 8, 24 15 T 48 15 T 72 12 T 100 15",
                      "M0 15 Q 12 18, 24 10 T 48 15 T 72 18 T 100 15",
                      "M0 15 Q 12 8, 24 15 T 48 15 T 72 12 T 100 15",
                    ],
              }}
              transition={{
                duration: isHovered ? 2.5 : 5.0,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </svg>
          <div className="absolute right-2 top-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-ping" />
            <span className="text-[7px] font-mono text-[var(--accent)]">LIVE</span>
          </div>
        </div>

        <div className="text-[6.5px] font-mono text-white/50 space-y-0.5 mt-1 leading-normal overflow-hidden h-[36px]">
          {logs.map((log, i) => (
            <div key={i} className="truncate">
              <span className="text-[var(--accent)]">&gt; </span>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinanceTrackerVisual({ isHovered }: { isHovered: boolean }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((p) => p + 1);
    }, isHovered ? 1500 : 3000);
    return () => clearInterval(timer);
  }, [isHovered]);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <div className="w-[200px] h-[115px] rounded-lg border border-[var(--line)] p-3 flex items-center justify-between gap-3 shadow-quiet"
        style={{ background: "rgba(255,245,230,0.03)" }}
      >
        {/* Circular gauge */}
        <div className="relative flex flex-col items-center justify-center">
          <svg className="w-14 h-14" viewBox="0 0 36 36">
            <path
              className="text-[var(--line)]"
              strokeWidth="2.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <motion.path
              className="text-[var(--accent)]"
              strokeWidth="3.2"
              strokeDasharray="100, 100"
              animate={{
                strokeDasharray: isHovered
                  ? [`${62 + (tick % 3) * 8}, 100`]
                  : ["70, 100"],
              }}
              transition={{ duration: 0.8 }}
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-[8px] font-bold text-[var(--ink)]">70%</span>
            <span className="block text-[5px] text-[var(--muted)] uppercase tracking-wider font-semibold">
              Limit
            </span>
          </div>
        </div>

        {/* Expense bars */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-[7px] font-semibold text-[var(--muted)] uppercase">
            <span>Expenses</span>
            <span className="text-[var(--accent)] font-bold">$1,240</span>
          </div>
          <div>
            <div className="flex justify-between text-[6px] text-[var(--ink)] font-medium">
              <span>Food</span>
              <span>45%</span>
            </div>
            <div className="h-1 w-full bg-[var(--line)] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: "45%" }}
                className="h-full rounded-full"
                style={{ background: "var(--accent)" }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[6px] text-[var(--ink)] font-medium">
              <span>Utilities</span>
              <span>25%</span>
            </div>
            <div className="h-1 w-full bg-[var(--line)] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: isHovered ? "32%" : "25%" }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full"
                style={{ background: "var(--accent2)" }}
              />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        key={tick}
        initial={{ opacity: 0, y: 15, scale: 0.8 }}
        animate={{
          opacity: [0, 1, 1, 0],
          y: [-5, -25],
          scale: [0.8, 1, 1, 0.9],
        }}
        transition={{ duration: 2.2, ease: "easeOut" }}
        className="absolute right-6 bottom-4 pointer-events-none rounded-full px-2 py-0.5 text-[8px] font-bold flex items-center gap-0.5 shadow-quiet text-[var(--bg)]"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--accent2))",
        }}
      >
        <TrendingUp size={8} /> +$120
      </motion.div>
    </div>
  );
}
