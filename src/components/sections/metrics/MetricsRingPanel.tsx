import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroCounter from "@/components/kit/MakroCounter";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: string; label: string };

type MetricsRingPanelProps = {
  title?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const RADII = Array.from({ length: 13 }, (_, index) => 6 + index * 11.5);

const DEFAULT_ITEMS: Metric[] = [
  { value: "412 MW", label: "Capacity installed" },
  { value: "38+", label: "Industrial sites" },
  { value: "96%", label: "Average uptime" },
  { value: "1.2M", label: "Tonnes of CO2 avoided" },
];

const MetricsRingPanel = ({ title = "Our numbers", items = DEFAULT_ITEMS, ariaLabel, className }: MetricsRingPanelProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);
  const open = { duration: kit.slow, ease: kit.easeInOut };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <motion.div
        initial={reduce ? false : "closed"}
        whileInView="open"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid w-[var(--container)] gap-[0.5rem] lg:grid-cols-2 lg:grid-rows-[minmax(min(47vw,39.75rem),auto)]"
      >
        <motion.div
          ref={panelRef}
          variants={{ closed: { clipPath: "inset(0% 0% 0% 100%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: open } }}
          className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[var(--radius-card)] bg-accent text-accent-foreground lg:aspect-auto"
        >
          <motion.svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMaxYMin slice"
            aria-hidden="true"
            style={{ scale: reduce ? 1 : scale }}
            className="absolute inset-0 size-full origin-top-right"
          >
            {RADII.map((radius, index) => (
              <motion.path
                key={radius}
                d={`M 100 ${radius} A ${radius} ${radius} 0 0 1 ${100 - radius} 0`}
                fill="none"
                strokeWidth="5.5"
                className="stroke-[color-mix(in_srgb,var(--accent-foreground)_10%,var(--accent))]"
                variants={{ closed: { pathLength: 0 }, open: { pathLength: 1, transition: { duration: kit.slow, ease: kit.ease, delay: 0.3 + index * 0.05 } } }}
              />
            ))}
          </motion.svg>
          <div className="relative flex items-center gap-[0.75rem] overflow-hidden px-[1rem] pb-[0.15em] -mb-[0.15em]">
            <motion.div
              variants={{ closed: { y: "110%" }, open: { y: "0%", transition: { duration: kit.base, ease: kit.ease, delay: 0.5 } } }}
              className="flex items-center gap-[0.75rem]"
            >
              <h2 className="text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{title}</h2>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[calc(var(--text-h2)*0.9)] shrink-0 rotate-90 lg:rotate-0">
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
        <motion.div
          data-tone="deep"
          variants={{ closed: { clipPath: "inset(0% 100% 0% 0%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: open } }}
          className="flex items-center justify-center overflow-hidden rounded-[var(--radius-card)] px-[clamp(0.75rem,3vw,3rem)] py-[clamp(1.5rem,4vw,4rem)]"
        >
          <ul className="grid w-full grid-cols-2">
            {items.map((item, index) => (
              <li key={index} className="relative flex min-w-0 flex-col items-center justify-center gap-[0.5rem] px-[clamp(0.5rem,2vw,2rem)] py-[clamp(1.75rem,4vw,3.5rem)] text-center [container-type:inline-size]">
                {index >= 2 && (
                  <motion.div
                    aria-hidden="true"
                    variants={{ closed: { scaleX: 0 }, open: { scaleX: 1, transition: { duration: kit.slow, ease: kit.easeInOut, delay: 0.45 + index * 0.04 } } }}
                    className="absolute inset-x-0 top-0 h-px origin-left bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
                  />
                )}
                {index % 2 === 1 && (
                  <motion.div
                    aria-hidden="true"
                    variants={{ closed: { scaleY: 0 }, open: { scaleY: 1, transition: { duration: kit.slow, ease: kit.easeInOut, delay: 0.45 + index * 0.04 } } }}
                    className="absolute inset-y-0 left-0 w-px origin-top bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
                  />
                )}
                <MakroCounter
                  value={item.value}
                  className="whitespace-nowrap text-[length:min(var(--text-h1),22cqi)] leading-[1.1] tracking-[-0.02em] text-accent [font-family:var(--font-label)]"
                />
                <motion.p
                  variants={{ closed: { opacity: 0, y: "1rem" }, open: { opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay: 0.15 + index * 0.06 } } }}
                  className="text-balance text-[length:var(--text-small)] leading-[1.35] text-foreground [overflow-wrap:anywhere]"
                >
                  {item.label}
                </motion.p>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MetricsRingPanel;
