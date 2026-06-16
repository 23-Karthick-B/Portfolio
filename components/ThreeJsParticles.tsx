"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, Compass, HelpCircle, RefreshCw } from "lucide-react";

export function ThreeJsParticles() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [visualMode, setVisualMode] = useState<"galaxy" | "wave">("galaxy");
  const [colorProfile, setColorProfile] = useState<"warm" | "forest">("warm");

  // Mouse tracking references
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    // Clear any existing canvas
    mount.innerHTML = "";

    // 1. Scene Setup
    const scene = new THREE.Scene();

    // 2. Camera Setup
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 5;

    // 3. Renderer Setup (transparent background to let CSS theme blend)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 4. Create Round Glow Particle Texture
    const createRoundTexture = () => {
      const c = document.createElement("canvas");
      c.width = 32;
      c.height = 32;
      const ctx = c.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1.0)");
        gradient.addColorStop(0.2, "rgba(255, 255, 255, 0.8)");
        gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.2)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0.0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);
      }
      return new THREE.CanvasTexture(c);
    };
    const particleTexture = createRoundTexture();

    // 5. Build Particles Geometry
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);

    // Particle Colors Setup
    const warmPalette = [
      new THREE.Color("#2f5d50"), // Emerald Green (accent)
      new THREE.Color("#D4AF37"), // Warm Gold
      new THREE.Color("#B45309"), // Amber
      new THREE.Color("#C2410C"), // Terracotta
      new THREE.Color("#EDE9E3"), // Muted cream
    ];

    const forestPalette = [
      new THREE.Color("#2f5d50"), // Accent Forest Green
      new THREE.Color("#8faea5"), // Sage
      new THREE.Color("#E0EBE7"), // Pale Mint
      new THREE.Color("#1a1a1a"), // Deep Ink
      new THREE.Color("#F5A623"), // Warm Gold spark
    ];

    const activePalette = colorProfile === "warm" ? warmPalette : forestPalette;

    // Generate Galaxy/Wave shapes
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      let x = 0, y = 0, z = 0;

      if (visualMode === "galaxy") {
        // Spiral coordinate maths
        const radius = Math.random() * 3.5;
        const spinAngle = radius * 1.8;
        const branchAngle = ((i % 3) * 2 * Math.PI) / 3; // 3 arms

        x = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.35;
        y = (Math.random() - 0.5) * 0.25;
        z = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.35;
      } else {
        // Flat Sine Wave mesh grid
        const u = (i % 45) / 45 - 0.5;
        const v = Math.floor(i / 45) / 45 - 0.5;
        x = u * 6.5;
        y = Math.sin(u * 5) * 0.5 + Math.cos(v * 5) * 0.5;
        z = v * 6.5;
      }

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      initialPositions[i3] = x;
      initialPositions[i3 + 1] = y;
      initialPositions[i3 + 2] = z;

      // Assign random color from active palette
      const col = activePalette[Math.floor(Math.random() * activePalette.length)];
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // 6. Create Material with Circular Glow Texture
    const material = new THREE.PointsMaterial({
      size: 0.09,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      map: particleTexture,
      blending: THREE.AdditiveBlending, // Overlay brightness
      depthWrite: false,
    });

    // 7. Assemble Points Object
    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // 8. Handle Mouse Movements (Easing)
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const translateY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      
      mouseRef.current.targetX = mouseX * 0.45;
      mouseRef.current.targetY = translateY * 0.45;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    // 9. Resize Observer
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // 10. Animation Ticking
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse rotation easing (Lerp)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Base rotation + mouse tilt
      if (visualMode === "galaxy") {
        particleSystem.rotation.y = elapsedTime * 0.06 + mouseRef.current.x;
        particleSystem.rotation.x = elapsedTime * 0.02 + mouseRef.current.y;
      } else {
        // Wave shifts
        particleSystem.rotation.y = elapsedTime * 0.02 + mouseRef.current.x * 0.3;
        particleSystem.rotation.x = 0.2 + mouseRef.current.y * 0.3;
        
        // Dynamically ripple points in code
        const posAttr = geometry.attributes.position;
        const posArray = posAttr.array as Float32Array;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;
          const originalX = initialPositions[i3];
          const originalZ = initialPositions[i3 + 2];
          
          // Compute complex wave ripple
          posArray[i3 + 1] = 
            Math.sin(originalX * 1.5 + elapsedTime * 1.5) * 0.4 +
            Math.cos(originalZ * 1.2 + elapsedTime * 1.2) * 0.3;
        }
        posAttr.needsUpdate = true;
      }

      // Render frame
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // 11. Cleanup WebGL Memory & Events
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver.disconnect();
      
      // Dispose Three.js objects
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
      
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [visualMode, colorProfile]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div
        ref={containerRef}
        className="relative aspect-square w-full min-h-[300px] sm:min-h-[350px] overflow-hidden rounded-2xl border border-line bg-[#FAF8F5] shadow-quiet"
      >
        {/* Ambient background blur inside container */}
        <div className="absolute inset-0 pointer-events-none opacity-40 bg-[linear-gradient(to_right,#e8e4dd_1px,transparent_1px),linear-gradient(to_bottom,#e8e4dd_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Glow core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-tint/40 opacity-70 blur-3xl pointer-events-none" />

        {/* Mounting div for Three.js Canvas */}
        <div ref={mountRef} className="absolute inset-0 block cursor-grab active:cursor-grabbing" />

        {/* WebGL HUD Indicator */}
        <div className="absolute bottom-3 left-4 pointer-events-none flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-line/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-accent/80 shadow-quiet">
          <Sparkles size={10} className="animate-spin" style={{ animationDuration: "3s" }} />
          <span>ThreeJS: {visualMode.toUpperCase()} VIEWPORT</span>
        </div>
      </div>

      {/* Mode Controls Console */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3 shadow-quiet">
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setVisualMode("galaxy")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              visualMode === "galaxy"
                ? "bg-accent text-white shadow-quiet"
                : "text-muted hover:bg-tint hover:text-ink"
            }`}
            title="Switch to Cosmic Galaxy"
          >
            <Compass size={13} /> Galaxy
          </button>
          <button
            onClick={() => setVisualMode("wave")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              visualMode === "wave"
                ? "bg-accent text-white shadow-quiet"
                : "text-muted hover:bg-tint hover:text-ink"
            }`}
            title="Switch to Wave Field"
          >
            <Sparkles size={13} /> Wave Field
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Color profiles */}
          <button
            onClick={() => setColorProfile("warm")}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              colorProfile === "warm"
                ? "border-accent/40 bg-[#FFF5E6] text-[#B45309]"
                : "border-line text-muted hover:bg-tint hover:text-ink"
            }`}
          >
            Warm Gold
          </button>
          <button
            onClick={() => setColorProfile("forest")}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
              colorProfile === "forest"
                ? "border-accent/40 bg-[#E0EBE7] text-accent"
                : "border-line text-muted hover:bg-tint hover:text-ink"
            }`}
          >
            Forest Green
          </button>
        </div>
      </div>
    </div>
  );
}
