import { useState, useRef, useCallback } from "react";
import * as THREE from "three";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MirrorStage from "./MirrorStage";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type BeforeAfterMirrorStageProps = {
  modelSrc: string;
  title?: string;
  glowBefore?: string;
  glowAfter?: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPos?: number;
  scale?: number;
  ariaLabel?: string;
  className?: string;
};

const prepareBefore = (model: THREE.Object3D): THREE.Object3D => {
  const cloned = model.clone(true);
  cloned.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (mesh.isMesh) {
      if (mesh.geometry) {
        mesh.geometry = mesh.geometry.clone();
        const posAttr = mesh.geometry.attributes.position;
        if (posAttr) {
          const count = posAttr.count;
          for (let i = 0; i < count; i++) {
            const x = posAttr.getX(i);
            const y = posAttr.getY(i);
            const z = posAttr.getZ(i);

            // Apply crash dent & crumple deformation specifically to side panels, fender & doors
            if (Math.abs(x) > 0.25 || (Math.abs(x) > 0.15 && y > 0.08 && y < 0.75)) {
              const sideSign = Math.sign(x) || 1;
              const indent = Math.sin(z * 7.0 + y * 5.0) * Math.cos(z * 3.5) * 0.075 + Math.sin(z * 14.0) * 0.03;
              const crease = Math.max(0, 1.0 - Math.abs(y - 0.35) * 3.2) * 0.055;
              const dentDepth = Math.abs(indent) + crease;

              posAttr.setX(i, x - sideSign * dentDepth * 0.85);
              posAttr.setY(i, y + indent * 0.2);
              posAttr.setZ(i, z + Math.sin(x * 8.0 + z * 4.0) * 0.03);
            }
          }
          posAttr.needsUpdate = true;
          mesh.geometry.computeVertexNormals();
        }
      }

      if (mesh.material) {
        const cloneMat = (mat: THREE.Material) => {
          const m = mat.clone() as THREE.MeshStandardMaterial;
          // Preserve the original car body color so it's the exact same car
          if ("roughness" in m && typeof m.roughness === "number") {
            m.roughness = Math.min(0.85, m.roughness + 0.35);
          }
          if ("metalness" in m && typeof m.metalness === "number") {
            m.metalness = Math.max(0.1, m.metalness * 0.6);
          }
          return m;
        };
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(cloneMat);
        } else {
          mesh.material = cloneMat(mesh.material);
        }
      }
    }
  });
  return cloned;
};

export default function BeforeAfterMirrorStage({
  modelSrc,
  title = "5XLINE",
  glowBefore = "#e5484d",
  glowAfter = "#cde4ff",
  beforeLabel = "Damaged (Before)",
  afterLabel = "Restored (After)",
  initialPos = 50,
  scale = 0.65,
  ariaLabel = "3D vehicle interactive before and after slider",
  className = "",
}: BeforeAfterMirrorStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(initialPos);
  const isDraggingRef = useRef(false);

  const updatePosFromEvent = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const newPos = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(newPos);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosFromEvent(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      updatePosFromEvent(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      setSliderPos((prev) => Math.max(0, prev - step));
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      setSliderPos((prev) => Math.min(100, prev + step));
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden select-none", className)}
      aria-label={ariaLabel}
    >
      {/* BEFORE Stage (Base layer on left side) */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <MirrorStage
          modelSrc={modelSrc}
          title={title}
          glow={glowBefore}
          scale={scale}
          prepare={prepareBefore}
          light={0.65}
          ariaLabel={`${ariaLabel} - Before`}
          className="size-full"
        />
        {/* Floating Before Label */}
        <div className="pointer-events-none absolute left-6 top-6 z-[10] flex items-center gap-2 rounded-full border border-destructive/40 bg-deep/80 px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-destructive backdrop-blur-md shadow-lg">
          <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
          {beforeLabel}
        </div>
      </div>

      {/* AFTER Stage (Clipped overlay on right side) */}
      <div
        className="absolute inset-0 z-[2]"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
      >
        <MirrorStage
          modelSrc={modelSrc}
          title={title}
          glow={glowAfter}
          scale={scale}
          light={0.85}
          ariaLabel={`${ariaLabel} - After`}
          className="size-full"
        />
        {/* Floating After Label */}
        <div className="pointer-events-none absolute right-6 top-6 z-[10] flex items-center gap-2 rounded-full border border-accent/40 bg-deep/80 px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-accent backdrop-blur-md shadow-lg">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          {afterLabel}
        </div>
      </div>

      {/* Interactive Divider Line & Drag Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Before and after slider handle"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPos)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="group absolute top-0 bottom-0 z-[20] -ml-5 flex h-full w-10 cursor-ew-resize touch-none items-center justify-center focus-visible:outline-none"
        style={{ left: `${sliderPos}%` }}
      >
        {/* Vertical Line */}
        <div className="h-full w-0.5 bg-gradient-to-b from-white/20 via-white to-white/20 shadow-[0_0_12px_rgba(255,255,255,0.8)]" />

        {/* Central Drag Handle Button */}
        <div className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-deep/90 text-white shadow-2xl backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-accent">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="m9 18-6-6 6-6" />
            <path d="m15 6 6 6-6 6" />
          </svg>
        </div>

        {/* Floating Drag Hint Pill */}
        <div className="pointer-events-none absolute bottom-8 z-[20] hidden whitespace-nowrap rounded-full border border-white/20 bg-deep/80 px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-white/90 backdrop-blur-md shadow-md sm:block">
          Drag to Compare
        </div>
      </div>
    </div>
  );
}
