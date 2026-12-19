import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface BeforeAfterSplitSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  ariaLabel?: string;
  className?: string;
}

export default function BeforeAfterSplitSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Before service state",
  afterAlt = "After service state",
  beforeLabel = "Before",
  afterLabel = "After",
  initial = 50,
  ariaLabel = "Compare before and after service",
  className,
}: BeforeAfterSplitSliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current;
      const handle = handleRef.current;
      const after = afterRef.current;
      if (!wrap || !handle || !after) return;

      let percent = initial;
      let width = wrap.getBoundingClientRect().width || 1;

      const apply = (value: number) => {
        percent = Math.min(100, Math.max(0, value));
        gsap.set(after, { clipPath: `inset(0 0 0 ${percent}%)` });
        handle.setAttribute("aria-valuenow", String(Math.round(percent)));
      };

      const setPositions = (value: number) => {
        width = wrap.getBoundingClientRect().width || 1;
        gsap.set(handle, { x: (value / 100) * width, left: "0px" });
        apply(value);
      };

      setPositions(percent);

      const drg = Draggable.create(handle, {
        type: "x",
        bounds: wrap,
        cursor: "ew-resize",
        activeCursor: "grabbing",
        onDrag() {
          if (width > 0) {
            apply((this.x / width) * 100);
          }
        },
      });

      const [drag] = drg;

      const onKey = (event: KeyboardEvent) => {
        const step = event.shiftKey ? 10 : 2;
        if (event.key === "ArrowLeft") setPositions(percent - step);
        else if (event.key === "ArrowRight") setPositions(percent + step);
        else return;
        event.preventDefault();
        if (drag) drag.update();
      };

      handle.addEventListener("keydown", onKey);

      const ro = new ResizeObserver(() => {
        setPositions(percent);
        if (drag) drag.update();
      });
      ro.observe(wrap);

      return () => {
        ro.disconnect();
        handle.removeEventListener("keydown", onKey);
        if (drag) drag.kill();
      };
    },
    { scope: ref, dependencies: [initial, beforeSrc, afterSrc] }
  );

  return (
    <div
      ref={ref}
      className={cn(
        "relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-card)] bg-card select-none border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] shadow-lg",
        className
      )}
    >
      {/* Before Image (Base layer) */}
      <div className="absolute inset-0 z-0">
        <Media
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-[var(--radius-button)] bg-black/70 backdrop-blur-md px-3 py-1.5 text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-semibold uppercase tracking-wider text-white shadow-sm border border-white/10">
          {beforeLabel}
        </div>
      </div>

      {/* After Image (Clipped overlay) */}
      <div
        ref={afterRef}
        className="absolute inset-0 z-0"
        style={{ clipPath: `inset(0 0 0 ${initial}%)` }}
      >
        <Media
          src={afterSrc}
          alt={afterAlt}
          draggable={false}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-[var(--radius-button)] bg-accent backdrop-blur-md px-3 py-1.5 text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-semibold uppercase tracking-wider text-accent-foreground shadow-sm">
          {afterLabel}
        </div>
      </div>

      {/* Draggable Divider Handle */}
      <div
        ref={handleRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={initial}
        className="group absolute top-0 bottom-0 z-20 -ml-0.5 flex h-full w-1 cursor-ew-resize touch-none items-center justify-center bg-accent focus-visible:outline-none"
        style={{ left: "0px" }}
      >
        <div className="relative flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-accent/40">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <path
              d="M20.7931 11.5L15.2931 5.99995L16.0002 5.29285L22.3537 11.6464V12.3535L16.0002 18.7071L15.2931 18L20.793 12.5L3.20719 12.5L8.70714 18L8.00004 18.7071L1.64648 12.3535L1.64648 11.6464L8.00004 5.29285L8.70714 5.99995L3.2071 11.5L20.7931 11.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
