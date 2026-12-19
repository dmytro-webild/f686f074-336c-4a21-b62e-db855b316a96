import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import Media, { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type ContactColumnWindowProps = {
  title?: string;
  address?: string;
  phone?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  images?: Photo[];
  ariaLabel?: string;
  labels?: { name: string; company: string; email: string; message: string };
  className?: string;
};

const defaults: Photo[] = [
  { imageSrc: "https://img.b2bpic.net/free-photo/female-mechanic-smiling-while-servicing-car_1170-1239.jpg", imageAlt: "Female mechanic smiling while servicing a car" },
  { imageSrc: "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1400", imageAlt: "Wind turbine on a green hill" },
];

const fieldDefs = [
  { name: "name", type: "text", wide: false },
  { name: "company", type: "text", wide: false },
  { name: "email", type: "email", wide: true },
];

const ContactColumnWindow = ({
  title = "Start a project",
  address,
  phone = "(805) 607-7765",
  submitText = "Send message",
  successText = "Thanks, we will be in touch soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  images = defaults,
  ariaLabel,
  labels = { name: "Name", company: "Company", email: "Email", message: "Message" },
  className,
}: ContactColumnWindowProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(windowRef, { once: true, amount: 0.15 });
  const form = useSiteForm();
  const [slide, setSlide] = useState({ current: 0, previous: -1, round: 0 });
  const { scrollYProgress } = useScroll({ target: windowRef, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const count = images.length;

  useEffect(() => {
    if (!inView || reduce || count < 2) return;
    const id = window.setInterval(() => setSlide((s) => ({ current: (s.current + 1) % count, previous: s.current, round: s.round + 1 })), 4000);
    return () => window.clearInterval(id);
  }, [inView, reduce, count]);

  const current = images[slide.current] ?? images[0];
  const previous = slide.previous >= 0 ? images[slide.previous] : undefined;
  const imgReady = useImageReady(windowRef, inView);
  const play = (inView && imgReady) || Boolean(reduce);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col">
          <MaskedLineReveal tag="h2" text={title} className="text-balance text-[length:var(--text-h2)] leading-[1.1]" />
          {(address || phone) && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {address && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                  className="flex-1 flex items-start gap-3 rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-card p-4 text-foreground"
                >
                  <svg className="mt-0.5 size-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Shop Address</p>
                    <p className="mt-0.5 font-medium text-[length:var(--text-body)]">{address}</p>
                  </div>
                </motion.div>
              )}
              {phone && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.12 }}
                  className="flex-1 flex items-start gap-3 rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-card p-4 text-foreground"
                >
                  <svg className="mt-0.5 size-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Phone Number</p>
                    <a href={`tel:${phone.replace(/\D/g, "")}`} className="mt-0.5 block font-medium text-[length:var(--text-body)] hover:underline">
                      {phone}
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          )}
          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-x-[var(--gap)] gap-y-8 sm:grid-cols-2"
          >
            {form.honeypot}
            {fieldDefs.map((field) => (
              <label key={field.name} className={cn("flex min-w-0 flex-col gap-2", field.wide && "sm:col-span-2")}>
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{labels[field.name as "name" | "company" | "email"]}</p>
                <input
                  name={field.name}
                  type={field.type}
                  required={field.name !== "company"}
                  className="w-full min-w-0 border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground"
                />
              </label>
            ))}
            <label className="flex min-w-0 flex-col gap-2 sm:col-span-2">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{labels.message}</p>
              <textarea name="message" rows={3} required className="w-full resize-none border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground" />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-pair group inline-flex items-center gap-[2px] rounded-full">
                <div className="btn-secondary">
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </div>
                <div className="btn-secondary size-[2.5rem] shrink-0 px-0">
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] group-hover:rotate-45 group-focus-visible:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                  </svg>
                </div>
              </button>
              {form.sent && <p role="status" className="text-[length:var(--text-small)] text-muted-foreground">{successText}</p>}
            </div>
          </motion.form>
        </div>
        <div ref={windowRef} className="relative h-[26rem] overflow-hidden rounded-[var(--radius-image)] lg:h-auto lg:min-h-[32rem]">
          <motion.div style={{ y: reduce ? 0 : drift }} className="absolute inset-x-0 -top-[6%] h-[112%]">
            {previous && <Media src={previous.imageSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
            <div key={slide.round} role="img" aria-label={current.imageAlt ?? ""} className="absolute inset-0">
              {[0, 1, 2, 3].map((strip) => (
                <motion.div
                  key={strip}
                  initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={play ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                  transition={{ duration: kit.slow, ease: kit.easeInOut, delay: strip * 0.07 }}
                  style={{ left: `${strip * 25}%` }}
                  className="absolute inset-y-0 w-[25.2%] overflow-hidden"
                >
                  <MotionMedia
                    src={current.imageSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={play ? { scale: 1 } : undefined}
                    transition={{ duration: kit.slow, ease: kit.ease }}
                    style={{ left: `${-strip * 100}%` }}
                    className="absolute top-0 h-full w-[400%] max-w-none object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
          {[1, 2, 3].map((line) => (
            <motion.div
              key={line}
              aria-hidden="true"
              initial={reduce ? false : { scaleY: 0 }}
              animate={play ? { scaleY: 1 } : undefined}
              transition={{ duration: kit.slow, ease: kit.easeInOut, delay: 0.3 + line * 0.07 }}
              style={{ left: `${line * 25}%` }}
              className="absolute inset-y-0 w-px origin-top bg-white/25"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactColumnWindow;
