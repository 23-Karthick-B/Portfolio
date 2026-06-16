"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, Magnet, Shuffle, RotateCcw, Activity } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

export function InteractivePlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [interactionMode, setInteractionMode] = useState<"attract" | "repel" | "connect">("attract");
  const [gravity, setGravity] = useState(false);
  const [particleCount, setParticleCount] = useState(60);

  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameIdRef = useRef<number | null>(null);

  // Warm theme colors
  const palette = [
    "rgba(47, 93, 80, 0.8)",   // #2f5d50 (accent)
    "rgba(107, 107, 107, 0.6)", // #6b6b6b (muted)
    "rgba(26, 26, 26, 0.7)",    // #1a1a1a (ink)
    "rgba(143, 174, 165, 0.75)", // tint accent
  ];

  // Helper to initialize particles
  const initParticles = (width: number, height: number, count: number) => {
    const arr: Particle[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 4 + 2,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: Math.random() * 0.5 + 0.4,
      });
    }
    particlesRef.current = arr;
  };

  // Trigger pulse wave of particles on click
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Add 12 explosion particles
    const newParticles: Particle[] = [];
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1.5;
      newParticles.push({
        x: clickX,
        y: clickY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 3 + 1.5,
        color: "rgba(47, 93, 80, 0.9)", // Accent green
        alpha: 1.0,
      });
    }
    // Append and keep length reasonable
    particlesRef.current = [...particlesRef.current, ...newParticles].slice(-120);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resizing
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      // Re-init if empty
      if (particlesRef.current.length === 0) {
        initParticles(canvas.width, canvas.height, particleCount);
      }
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Main animation loop
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // Draw connections first
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            const opacity = (1 - dist / 85) * 0.18;
            ctx.strokeStyle = `rgba(47, 93, 80, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach((p) => {
        // Apply physics/gravity
        if (gravity) {
          p.vy += 0.08; // Gravity pulls downwards
          p.vx *= 0.99; // Simple friction
        }

        // Apply mouse force
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const force = (180 - dist) / 180;
            if (interactionMode === "attract") {
              p.vx += (dx / dist) * force * 0.12;
              p.vy += (dy / dist) * force * 0.12;
            } else if (interactionMode === "repel") {
              p.vx -= (dx / dist) * force * 0.22;
              p.vy -= (dy / dist) * force * 0.22;
            } else if (interactionMode === "connect" && dist < 120) {
              // Draw extra responsive lines to the cursor
              ctx.strokeStyle = `rgba(47, 93, 80, ${(1 - dist / 120) * 0.35})`;
              ctx.lineWidth = 1.0;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          }
        }

        // Apply speed limit
        const limit = gravity ? 8 : 2.5;
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > limit) {
          p.vx = (p.vx / speed) * limit;
          p.vy = (p.vy / speed) * limit;
        }

        // Position update
        p.x += p.vx;
        p.y += p.vy;

        // Collision boundary
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -0.8;
        } else if (p.x > canvas.width) {
          p.x = canvas.width;
          p.vx *= -0.8;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy *= -0.8;
        } else if (p.y > canvas.height) {
          p.y = canvas.height;
          p.vy *= -0.8;
          if (gravity && Math.abs(p.vy) < 0.2) {
            // Give slight kick so they don't rest completely
            p.vy = -Math.random() * 0.5 - 0.2;
          }
        }

        // Fade explosion particles gradually
        if (p.alpha > 0.4 && p.color.includes("rgba(47, 93, 80, 0.9)")) {
          p.alpha -= 0.005;
        }

        // Draw particle
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameIdRef.current = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      resizeObserver.disconnect();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [interactionMode, gravity, particleCount]);

  const handleReset = () => {
    if (canvasRef.current) {
      initParticles(canvasRef.current.width, canvasRef.current.height, particleCount);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div
        ref={containerRef}
        className="relative aspect-square w-full min-h-[300px] sm:min-h-[350px] overflow-hidden rounded-2xl border border-line bg-[#F8F6F1] shadow-quiet"
      >
        {/* Background Decorative Art Grids */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[linear-gradient(to_right,#e8e4dd_1px,transparent_1px),linear-gradient(to_bottom,#e8e4dd_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Floating Ambient Warm Circles */}
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-tint opacity-50 blur-2xl pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-tint/80 opacity-60 blur-3xl pointer-events-none" />

        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="absolute inset-0 block cursor-crosshair"
          aria-label="Interactive particle simulator responding to mouse hover and clicks"
        />

        {/* Small HUD indicator */}
        <div className="absolute bottom-3 left-4 pointer-events-none flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-line/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-accent/80 shadow-quiet">
          <Activity size={10} className="animate-pulse" />
          <span>Interactive Grid: {particlesRef.current.length + 1} NODES</span>
        </div>
      </div>

      {/* Control Console */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3 shadow-quiet">
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setInteractionMode("attract")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              interactionMode === "attract"
                ? "bg-accent text-white shadow-quiet"
                : "text-muted hover:bg-tint hover:text-ink"
            }`}
            title="Particles attract to your cursor"
          >
            <Magnet size={13} /> Attract
          </button>
          <button
            onClick={() => setInteractionMode("repel")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              interactionMode === "repel"
                ? "bg-accent text-white shadow-quiet"
                : "text-muted hover:bg-tint hover:text-ink"
            }`}
            title="Particles fly away from your cursor"
          >
            <Zap size={13} /> Repel
          </button>
          <button
            onClick={() => setInteractionMode("connect")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              interactionMode === "connect"
                ? "bg-accent text-white shadow-quiet"
                : "text-muted hover:bg-tint hover:text-ink"
            }`}
            title="Draw nodes connecting to your cursor"
          >
            <Shuffle size={13} /> Connect
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setGravity(!gravity)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              gravity
                ? "border-accent/40 bg-[#E0EBE7] text-accent"
                : "border-line text-muted hover:bg-tint hover:text-ink"
            }`}
          >
            {gravity ? "Gravity ON" : "Gravity OFF"}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center justify-center rounded-lg border border-line p-1.5 text-muted hover:bg-tint hover:text-ink transition-colors"
            title="Reset Simulation"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
