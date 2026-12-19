import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import BeforeAfterSplitSlider from "@/components/gallery/BeforeAfterSplitSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Industry = {
  title: string;
  description?: string;
  facts?: string[];
  imageSrc?: string;
  imageAlt?: string;
  beforeSrc?: string;
  beforeAlt?: string;
  href?: string;
};

type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

const defaultItems: Industry[] = [
  {
    title: "Car Body Repair",
    description: "Expert car body repair, collision damage restoration, panel beating, dent & scratch repair, and precision color paint refinishing.",
    facts: ["Collision damage & dent repair", "Body panel restoration & alignment", "Precision color match paint refinishing"],
    imageSrc: "photo://auto body repair technician fixing damaged car panel in workshop",
    imageAlt: "Auto body repair technician fixing damaged car panel in workshop",
    beforeSrc: "photo://dented damaged car body collision repair before restoration",
    beforeAlt: "Damaged dented car body before auto body repair",
    href: "#contact",
  },
  {
    title: "Engine Diagnostics",
    description: "Full computer scan, error code diagnostics, sensor testing, and engine performance tuning.",
    facts: ["OBD-II scanner diagnosis", "Check engine light trouble codes", "Spark plug & ignition system test"],
    imageSrc: "https://img.b2bpic.net/free-photo/car-mechanic-using-laptop-while-running-engine-diagnostic-repair-shop_637285-11553.jpg",
    imageAlt: "Car mechanic using laptop while running engine diagnostic at repair shop",
    beforeSrc: "https://img.b2bpic.net/free-photo/car-mechanic-using-laptop-while-running-engine-diagnostic-repair-shop_637285-11553.jpg",
    beforeAlt: "damaged car engine bay broken auto repair",
    href: "#contact",
  },
  {
    title: "Brake Repair & Service",
    description: "Comprehensive brake pad replacement, rotor resurfacing, line bleeding, and ABS system repair.",
    facts: ["Brake pad & rotor replacement", "Brake fluid flush & bleed", "ABS brake safety inspection"],
    imageSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-cleaning-car-s-air-filter-with-air-blow-gun-workshop_637285-4217.jpg",
    imageAlt: "Auto mechanic cleaning cars air filter with air blow gun in a workshop",
    beforeSrc: "https://img.b2bpic.net/free-photo/front-view-woman-car_23-2148258069.jpg",
    beforeAlt: "Front view of woman and car",
    href: "#contact",
  },
  {
    title: "Oil & Maintenance",
    description: "Synthetic oil changes, oil filter replacement, fluid top-offs, and 30-point safety checkups.",
    facts: ["Full synthetic oil & filter change", "Fluid levels check & top-off", "Multi-point vehicle inspection"],
    imageSrc: "https://img.b2bpic.net/free-photo/car-wheel-with-new-tires-close-up_1303-31692.jpg?_wi=1",
    imageAlt: "Car wheel with new tires close up",
    beforeSrc: "https://img.b2bpic.net/free-photo/car-mechanic-using-laptop-while-running-engine-diagnostic-repair-shop_637285-11553.jpg",
    beforeAlt: "dirty broken car under hood before maintenance",
    href: "#contact",
  },
  {
    title: "Tire & Suspension",
    description: "Precision laser wheel alignment, tire rotation, wheel balancing, and strut/shock absorber replacement.",
    facts: ["Laser 4-wheel alignment", "Tire rotation & high-speed balancing", "Shocks & struts safety check"],
    imageSrc: "https://img.b2bpic.net/free-photo/male-car-mechanic-working-car-repair-shop_23-2150367555.jpg",
    imageAlt: "Male car mechanic working in the car repair shop",
    beforeSrc: "https://img.b2bpic.net/free-photo/insurance-agent-working-site-car-accident-claim-process-people-car-insurance-claim_1150-18107.jpg",
    beforeAlt: "Insurance agent working during on site car accident claim process, people and car insurance claim",
    href: "#contact",
  },
];

const fallbackBeforePhotos: Record<string, string> = {
  "Car Body Repair": "photo://dented damaged car body collision repair before restoration",
  "Engine Diagnostics": "https://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881852.jpg",
  "Brake Repair & Service": "https://img.b2bpic.net/free-photo/car-damage-road-accident-car-insurance_1150-18101.jpg",
  "Oil & Maintenance": "https://img.b2bpic.net/free-photo/young-man-trying-repair-car_23-2148514927.jpg",
  "Tire & Suspension": "https://img.b2bpic.net/free-photo/stopped-white-car-with-punctured-tire-roadside_651396-2014.jpg",
};

export default function ServicesIndustryTiles({
  label = "OUR REPAIR SERVICES",
  title = "Comprehensive Auto Repair Services",
  description,
  items = defaultItems,
  linkText = "Visit Our Shop",
  ariaLabel,
  className,
}: ServicesIndustryTilesProps) {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = items[activeIndex] ?? items[0];
  const beforePhoto =
    activeItem.beforeSrc ||
    fallbackBeforePhotos[activeItem.title] ||
    "https://img.b2bpic.net/free-photo/car-engine_1373-183.jpg";

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Services"}
      className={cn(
        "relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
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
                  className="max-w-[18em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
                />
              )}
            </div>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:max-w-[22rem]"
              >
                {description}
              </motion.p>
            )}
          </div>
        )}

        {/* Service Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] pb-4">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-button)] px-4 py-2 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-card text-muted-foreground hover:bg-[color-mix(in_srgb,var(--card)_80%,var(--foreground))] hover:text-foreground"
                )}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Before / After Slider Showcase Section */}
        <motion.div
          key={activeIndex}
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="grid gap-[1.5rem] lg:grid-cols-12 lg:items-stretch"
        >
          {/* Before & After Slider Column (Dedicated area in flow) */}
          <div className="lg:col-span-7 flex items-center">
            <BeforeAfterSplitSlider
              beforeSrc={beforePhoto}
              afterSrc={activeItem.imageSrc || photo(4508751)}
              beforeAlt={activeItem.beforeAlt || `${activeItem.title} before repair`}
              afterAlt={activeItem.imageAlt || `${activeItem.title} after repair`}
              beforeLabel="Before Service"
              afterLabel="After Service"
              initial={50}
              ariaLabel={`Compare before and after for ${activeItem.title}`}
              className="w-full"
            />
          </div>

          {/* Active Service Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-[1.5rem] rounded-[var(--radius-card)] bg-card border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] p-[clamp(1.25rem,2.5vw,2rem)] text-foreground">
            <div className="flex flex-col gap-[1rem]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-accent">
                  Service Comparison
                </span>
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_15%,transparent)] px-2.5 py-0.5 font-[family-name:var(--font-label)] text-[length:var(--text-label)] text-accent">
                  0{activeIndex + 1} / 0{items.length}
                </span>
              </div>

              <h3 className="text-balance text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold leading-[1.2] tracking-[var(--heading-tracking)]">
                {activeItem.title}
              </h3>

              {activeItem.description && (
                <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  {activeItem.description}
                </p>
              )}

              {activeItem.facts && activeItem.facts.length > 0 && (
                <div className="mt-2 flex flex-col gap-2">
                  <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                    Included Services:
                  </span>
                  <ul className="flex flex-col border-t border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]">
                    {activeItem.facts.map((fact, factIndex) => (
                      <li
                        key={factIndex}
                        className="flex items-center gap-2 border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] py-2 text-[length:var(--text-small)]"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="size-4 shrink-0 text-accent"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M13.25 4.75L6 12L2.75 8.75" />
                        </svg>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-2">
              <HydraArrowPill
                text={linkText}
                href={activeItem.href ?? "#contact"}
                tone="lime"
              />
            </div>
          </div>
        </motion.div>

        {/* All Services Grid Overview */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 pt-4">
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "kit-card group cursor-pointer flex flex-col justify-between gap-4 p-5 transition-all duration-300 border outline-none",
                  isCurrent
                    ? "border-accent ring-1 ring-accent/50 bg-[color-mix(in_srgb,var(--card)_90%,var(--accent))]"
                    : "border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] hover:border-accent/40"
                )}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] text-muted-foreground">
                      0{idx + 1}
                    </span>
                    {isCurrent && (
                      <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-accent-foreground">
                        Active Preview
                      </span>
                    )}
                  </div>
                  <h4 className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-heading)] font-medium leading-[1.2]">
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className="text-[length:var(--text-small)] text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] text-[length:var(--text-label)] font-[family-name:var(--font-label)] font-semibold uppercase text-accent">
                  <span>Compare Slider</span>
                  <svg
                    viewBox="0 0 16 16"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
