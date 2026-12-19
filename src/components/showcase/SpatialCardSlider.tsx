"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useReducedMotion } from "motion/react";
import { useFullBleed } from "@/components/kit/useFullBleed";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  title: string;
  description?: string;
  facts?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

export type SpatialCardSliderProps = {
  label?: string;
  title?: string;
  description?: string;
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  label,
  title,
  description,
  items,
  curve = 30,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Auto Repair Services Carousel",
  className,
}: SpatialCardSliderProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);

  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: isReduced ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };

    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer =
      autoplay > 0 && !isReduced
        ? window.setInterval(() => {
            if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel ?? title ?? "Services"}
      className={cn(
        "relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(2.5rem,4.5vw,4rem)]">
        {/* Section Header */}
        {(label || title || description) && (
          <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
            <div className="flex w-full min-w-0 flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
              {label && (
                <motion.div
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, ease: kit.easeInOut }}
                  className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
                >
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.fast, delay: kit.fast }}
                    className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider font-semibold"
                  >
                    {label}
                  </motion.p>
                </motion.div>
              )}
              {title && (
                <MaskedLineReveal
                  tag="h2"
                  text={title}
                  stagger={0.06}
                  duration={kit.base}
                  ease={kit.ease}
                  className="max-w-[20em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
                />
              )}
            </div>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:max-w-[24rem]"
              >
                {description}
              </motion.p>
            )}
          </div>
        )}

        {/* 3D Curved Carousel Canvas Container */}
        <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none py-4">
          <div
            ref={stageRef}
            data-demo-stage
            data-dragging="false"
            className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] data-[dragging=true]:cursor-grabbing min-h-[420px] md:min-h-[480px]"
          >
            {cards.map((item, i) => {
              const isCurrent = i % total === active;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  aria-hidden={!isCurrent || i >= total ? true : undefined}
                  className={cn(
                    "flex w-[16em] flex-col gap-3 rounded-[var(--radius-card)] border border-border bg-card p-4 text-card-foreground shadow-xl will-change-transform [grid-area:1/1] md:w-[22em] transition-colors duration-300",
                    isCurrent ? "border-accent/50 ring-1 ring-accent/30" : ""
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      draggable={false}
                      loading={i < total ? "eager" : "lazy"}
                      decoding="async"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  <div data-effect-copy className="flex flex-col gap-2 px-1 text-left">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-tight text-foreground truncate">
                      {item.title}
                    </h3>
                    {(item.description || (item.facts && item.facts.length > 0)) && (
                      <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.description || item.facts?.join(" • ")}
                      </p>
                    )}

                    {item.href && (
                      <div className="pt-2">
                        <a
                          href={item.href}
                          className="inline-flex items-center gap-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase font-semibold text-accent hover:underline"
                        >
                          Book Service &rarr;
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Prev / Next & Indicators Navigation */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => goRef.current(-1)}
              className="btn-secondary inline-flex h-11 cursor-pointer items-center justify-center rounded-[var(--radius-button)] bg-secondary px-6 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-secondary-foreground hover:bg-[color-mix(in_srgb,var(--secondary)_80%,var(--foreground))] transition-colors"
            >
              {prevLabel}
            </button>

            <div className="flex items-center gap-2 px-2">
              {items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={item.title}
                  aria-current={i === active ? true : undefined}
                  onClick={() => goToRef.current(i)}
                  className={cn(
                    "size-2.5 cursor-pointer rounded-full transition-all duration-300",
                    i === active ? "bg-accent scale-125" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goRef.current(1)}
              className="btn-primary inline-flex h-11 cursor-pointer items-center justify-center rounded-[var(--radius-button)] bg-primary px-6 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpatialCardSlider;
