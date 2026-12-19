import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TestimonialItem = {
  name: string;
  role?: string;
  quote: string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  title?: string;
  author?: string;
};

export type TiltingStoryCardsProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: TestimonialItem[];
  ariaLabel?: string;
  className?: string;
};

const DESKTOP = "(min-width: 880px)";

const useDesktop = () => {
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
};

const defaultItems: TestimonialItem[] = [
  {
    name: "Sarah M.",
    role: "Happy Driver",
    quote: "5xline Inc fixed my brake noise the same day. Transparent pricing and honest mechanics who explained everything.",
    imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg?_wi=1",
    imageAlt: "Happy woman signing paperwork at auto repair shop and looking at camera"
  },
  {
    name: "Mark W.",
    role: "Regular Visitor",
    quote: "I bring all my vehicles here for routine oil changes and tire rotations. Fast, reliable service every time.",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-choosing-car-car-showroom_1303-31980.jpg?_wi=1",
    imageAlt: "Woman choosing a car in a car showroom"
  },
  {
    name: "Emily D.",
    role: "Safety Conscious",
    quote: "They performed a full safety inspection before my road trip. The vehicle ran perfectly for thousands of miles.",
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-woman-posing_23-2150171294.jpg?_wi=1",
    imageAlt: "Front view smiley woman posing"
  },
  {
    name: "Robert T.",
    role: "Tech Enthusiast",
    quote: "Accurate computer diagnostics solved my engine check light issue fast. Honest pricing and skilled service.",
    imageSrc: "https://img.b2bpic.net/free-photo/man-isolated-showing-emotions-end-gestures_1303-30107.jpg?_wi=1",
    imageAlt: "mechanic holding a wrench"
  },
  {
    name: "Jessica B.",
    role: "Longtime Client",
    quote: "Been bringing my car here for years. Fair quotes, expert transmission repair, and friendly service always.",
    imageSrc: "https://img.b2bpic.net/free-photo/expert-informs-woman-car-motor-costs_482257-96392.jpg?_wi=1",
    imageAlt: "Expert informs woman of car motor costs"
  }
];

const StoryCard = ({ item, index, animate }: { item: TestimonialItem; index: number; animate: boolean }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start end", "end start"] });
  const first = index === 0;
  const isEven = index % 2 === 0;

  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], first ? [3.13, 0, 3.44] : isEven ? [-5.25, 0, 3.44] : [4.5, 0, -3.8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], first ? [0, 0, 20] : [-20, 0, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.85, 1, 1, 0.85]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.25],
    ["inset(0% 50% 0% 0% round 1.5rem)", "inset(0% 0% 0% 0% round 1.5rem)"]
  );
  const x = useTransform(scrollYProgress, [0, 0.25], ["25%", "0%"]);
  const copyOpacity = useTransform(scrollYProgress, [0.2, 0.3], [0, 1]);

  const name = item.name || item.author || "";
  const role = item.role;
  const quote = item.quote || item.title || "";

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[64rem]">
      <motion.div style={animate ? { scale } : undefined} className="will-change-transform [perspective:1200px]">
        <motion.div
          style={animate ? { rotate, rotateX, ...(first ? { clipPath, x } : {}) } : undefined}
          className="grid grid-cols-1 gap-[1.25rem] rounded-[var(--radius-card)] border border-border bg-card p-[1rem] shadow-md will-change-transform lg:grid-cols-2 lg:gap-[2rem] lg:p-[1.5rem]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] bg-muted lg:aspect-square">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt ?? name}
              loading="lazy"
              draggable={false}
              decoding="async"
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
            />
          </div>
          <motion.div
            style={animate && first ? { opacity: copyOpacity } : undefined}
            className="flex flex-col justify-between gap-[1.25rem] p-[0.5rem] lg:p-[1.5rem] lg:pl-0"
          >
            <div className="flex flex-col gap-[1rem]">
              <div className="flex items-center gap-[0.25rem] text-accent" aria-label="5 star rating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="size-[1.125rem] fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-pretty [font-family:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] text-card-foreground">
                “{quote}”
              </blockquote>
            </div>

            <div className="flex flex-col gap-[0.25rem] border-t border-border/60 pt-[0.875rem]">
              <p className="text-[length:var(--text-body)] font-medium text-foreground">{name}</p>
              {role && <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">{role}</p>}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const TiltingStoryCards = ({
  label = "OUR CUSTOMER FEEDBACK",
  title = "What Our Customers Say",
  description = "Real feedback from local drivers who trust our vehicle care.",
  items = defaultItems,
  className = "",
  ariaLabel = "Testimonials",
}: TiltingStoryCardsProps) => {
  const desktop = useDesktop();
  const reduced = useReducedMotion();
  const animate = desktop && !reduced;
  const kit = useKitMotion();

  if (!items.length) return null;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative w-full bg-background py-[var(--section-space)] text-foreground overflow-x-clip", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center mb-[clamp(2rem,4vw,4rem)]">
        {label && (
          <motion.div
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.fast, ease: kit.easeInOut }}
            className="origin-center bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
          >
            <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
              {label}
            </p>
          </motion.div>
        )}
        {title && (
          <MaskedLineReveal
            tag="h2"
            text={title}
            stagger={0.06}
            duration={kit.base}
            ease={kit.ease}
            className="mx-auto max-w-[18em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
        )}
        {description && (
          <motion.p
            initial={reduced ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mx-auto max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,6rem)] px-[0.5rem] lg:px-[1.5rem]">
        {items.map((item, i) => (
          <StoryCard key={item.name || item.title || i} item={item} index={i} animate={animate} />
        ))}
      </div>
    </section>
  );
};

export default TiltingStoryCards;
