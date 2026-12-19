import { useState } from "react";
import Reveal from "@/components/kit/Reveal";
import Media from "@/components/kit/Media";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import BeforeAfterSplitSlider from "@/components/gallery/BeforeAfterSplitSlider";
import HoverProjectList from "@/components/showcase/HoverProjectList";

const EXAMPLE_JOBS = [
  {
    id: "job-1",
    title: "Sedan Collision Damage & Body Panel Restoration",
    category: "Car Body Repair",
    location: "Los Angeles Main Repair Center",
    turnaround: "3 Days",
    vehicle: "Executive Sedan",
    beforeSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-checking-car_1303-14041.jpg",
    beforeAlt: "Damaged car body with dented side panel before collision restoration",
    afterSrc: "https://img.b2bpic.net/free-photo/employees-working-together-fix-car_482257-76242.jpg",
    afterAlt: "Restored polished sedan body with precision paint finish",
    description: "Complete repair of front-end collision damage including frame realignment, replacement fender installation, custom color match paint, and high-gloss clear coat finish.",
    highlights: [
      "Precision laser frame alignment",
      "OEM replacement panel fitting",
      "Multi-stage metallic paint refinish"
    ]
  },
  {
    id: "job-2",
    title: "Engine Diagnostics & Performance Overhaul",
    category: "Engine Diagnostics",
    location: "Los Angeles Main Repair Center",
    turnaround: "1 Day",
    vehicle: "Sports V6 Coupe",
    beforeSrc: "https://img.b2bpic.net/free-photo/brutal-tattooed-bearded-mechanic-specialist-repairs-car-engine-which-is-raised-hydraulic-lift-garage-service-station_613910-19599.jpg",
    beforeAlt: "Worn engine bay on hydraulic lift undergoing diagnostic checks",
    afterSrc: "https://img.b2bpic.net/free-photo/hands-mechanic-using-diagnostic-tool_1170-1146.jpg",
    afterAlt: "Mechanic performing final computer diagnostic scan on tuned engine bay",
    description: "Diagnostic scan resolved check engine codes, followed by spark plug replacement, fuel injector cleaning, sensor calibration, and full system tuning.",
    highlights: [
      "OBD-II computer fault code resolution",
      "Ignition coil & spark plug replacement",
      "Electronic sensor calibration"
    ]
  },
  {
    id: "job-3",
    title: "Complete Ceramic Brake Overhaul & Rotor Resurfacing",
    category: "Brake Repair & Service",
    location: "Oxnard Service Center (640 Mountain View Ave)",
    turnaround: "Same Day",
    vehicle: "Luxury SUV",
    beforeSrc: "https://img.b2bpic.net/free-photo/miserable-woman-crying-while-calling-help-mobile-phone-after-car-accident_637285-1089.jpg",
    beforeAlt: "Worn brake disc assembly before service",
    afterSrc: "https://img.b2bpic.net/free-photo/male-mechanic-working-shop-car_23-2150170035.jpg",
    afterAlt: "Mechanic installing fresh high-performance ceramic brake pads and rotors",
    description: "Full brake system inspection, precision rotor resurfacing, installation of premium noise-free ceramic pads, and complete hydraulic fluid flush.",
    highlights: [
      "Ceramic low-dust pad installation",
      "Precision rotor resurfacing",
      "ABS safety check & fluid flush"
    ]
  }
];

const HOVER_PROJECT_ITEMS = [
  {
    title: "BMW M4 - Frame Alignment & Body Paint",
    meta: ["Body Repair", "LA Main Center", "3 Days"],
    imageSrc: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593873.jpg",
    imageAlt: "Auto service salon doign car wrapping",
    href: "/#contact"
  },
  {
    title: "Ford F-150 - Transmission & Drivetrain Flush",
    meta: ["Maintenance", "Los Angeles", "1 Day"],
    imageSrc: "https://img.b2bpic.net/free-photo/mechanic-checking-car_329181-11879.jpg",
    imageAlt: "Mechanic checking a car",
    href: "/#contact"
  },
  {
    title: "Audi S5 - Ceramic Brake & Caliper Upgrade",
    meta: ["Brake Service", "LA Main Center", "Same Day"],
    imageSrc: "https://img.b2bpic.net/free-photo/man-fixing-wheel-bolts_23-2148321924.jpg",
    imageAlt: "Man fixing the wheel bolts",
    href: "/#contact"
  },
  {
    title: "Mercedes C-Class - Computer Fault & Sensor Diagnostic",
    meta: ["Diagnostics", "LA Main Center", "1 Day"],
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-woman-repairing-car_23-2150171260.jpg",
    imageAlt: "Top view woman repairing car",
    href: "/#contact"
  },
  {
    title: "Porsche - Laser Wheel Alignment & Suspension Tuning",
    meta: ["Tire & Suspension", "LA Main Center", "2 Hours"],
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-mechanic-carrying-tyre_1170-1157.jpg",
    imageAlt: "Portrait of mechanic carrying a tyre",
    href: "/#contact"
  }
];

export default function OurJobsPage() {
  const [activeJobId, setActiveJobId] = useState(EXAMPLE_JOBS[0].id);
  const activeJob = EXAMPLE_JOBS.find((j) => j.id === activeJobId) || EXAMPLE_JOBS[0];

  return (
    <div className="pt-24 pb-16 bg-background text-foreground">
      {/* ─── Hero Section ─── */}
      <section className="py-[var(--section-space)] relative bg-background border-b border-border" data-webild-section="OurJobsHero">
        <div className="w-[var(--container)] mx-auto px-4">
          <Reveal variant="fade" delay={0.1}>
            <div className="inline-block bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground mb-6">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
                5XLINE INC PORTFOLIO
              </p>
            </div>
          </Reveal>

          <div className="max-w-4xl">
            <Reveal variant="up" delay={0.2}>
              <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] [font-weight:var(--heading-weight)] text-foreground leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] mb-6">
                Example Our Jobs
              </h1>
            </Reveal>

            <Reveal variant="up" delay={0.3}>
              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed mb-8 max-w-3xl font-[family-name:var(--font-body)]">
                Explore real examples of automotive repair, body panel restoration, engine diagnostics, brake upgrades, and vehicle maintenance completed by our skilled mechanics at our main repair centre in Los Angeles, CA and Oxnard service center at 640 Mountain View Ave, Oxnard, CA 93030.
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.4}>
              <div className="flex flex-wrap gap-4 items-center">
                <HydraArrowPill text="Visit Our Shop" href="/#contact" tone="lime" />
                <HydraArrowPill text="View All Services" href="/#services" tone="deep" />
              </div>
            </Reveal>
          </div>

          {/* Quick Metrics Bar */}
          <Reveal variant="up" delay={0.5}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-border/60">
              <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border">
                <div className="font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-semibold text-accent">5,000+</div>
                <div className="text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground mt-1">Vehicles Serviced</div>
              </div>
              <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border">
                <div className="font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-semibold text-accent">100%</div>
                <div className="text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground mt-1">Quality Guarantee</div>
              </div>
              <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border">
                <div className="font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-semibold text-accent">15+ Years</div>
                <div className="text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground mt-1">Master Mechanics</div>
              </div>
              <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border">
                <div className="font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-semibold text-accent">LA & Oxnard</div>
                <div className="text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground mt-1">Los Angeles & Oxnard, CA</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Interactive Before & After Job Slider ─── */}
      <section className="py-[var(--section-space)] bg-background border-b border-border" data-webild-section="BeforeAfterJobs">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <Reveal variant="fade" delay={0.1}>
                <div className="inline-block bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground mb-3">
                  <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
                    INTERACTIVE REPAIR COMPARISON
                  </p>
                </div>
              </Reveal>
              <Reveal variant="up" delay={0.2}>
                <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
                  Before & After Job Highlights
                </h2>
              </Reveal>
            </div>
            <Reveal variant="up" delay={0.3}>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_JOBS.map((job) => (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => setActiveJobId(job.id)}
                    className={`px-4 py-2 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-[family-name:var(--font-body)] transition-colors ${
                      activeJobId === job.id
                        ? "bg-accent text-accent-foreground font-medium"
                        : "bg-card text-muted-foreground hover:text-foreground border border-border"
                    }`}
                  >
                    {job.category}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSplitSlider
                beforeSrc={activeJob.beforeSrc}
                beforeAlt={activeJob.beforeAlt}
                beforeLabel="Before Service"
                afterSrc={activeJob.afterSrc}
                afterAlt={activeJob.afterAlt}
                afterLabel="Completed Restoration"
                initial={50}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="p-6 md:p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-5">
                <div className="inline-block px-3 py-1 rounded-[var(--radius-card)] bg-deep text-accent font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider border border-border/50">
                  {activeJob.category} • {activeJob.turnaround}
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
                  {activeJob.title}
                </h3>
                <p className="text-[length:var(--text-body)] font-[family-name:var(--font-body)] text-muted-foreground leading-relaxed">
                  {activeJob.description}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] text-foreground uppercase tracking-wider mb-3">
                    Job Highlights
                  </p>
                  <ul className="space-y-2">
                    {activeJob.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground border-t border-border/60">
                  <span>Location: <strong className="text-foreground font-medium">{activeJob.location}</strong></span>
                  <span>Vehicle: <strong className="text-foreground font-medium">{activeJob.vehicle}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Completed Jobs Grid ─── */}
      <section className="py-[var(--section-space)] bg-background border-b border-border" data-webild-section="JobsGrid">
        <div className="w-[var(--container)] mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <Reveal variant="fade" delay={0.1}>
              <div className="inline-block bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground mb-3">
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
                  DETAILED CASE STUDIES
                </p>
              </div>
            </Reveal>
            <Reveal variant="up" delay={0.2}>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-4">
                Example Completed Vehicle Repair Jobs
              </h2>
            </Reveal>
            <Reveal variant="up" delay={0.3}>
              <p className="text-[length:var(--text-body)] font-[family-name:var(--font-body)] text-muted-foreground leading-relaxed">
                Here is a selection of recent jobs handled by 5xline Inc. Every project receives comprehensive diagnostics, genuine quality replacement parts, and a rigorous multi-point inspection before delivery.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXAMPLE_JOBS.map((job, index) => (
              <Reveal key={job.id} variant="up" delay={0.2 + index * 0.1}>
                <div className="rounded-[var(--radius-card)] bg-card border border-border overflow-hidden flex flex-col h-full group hover:border-accent/40 transition-colors">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <Media
                      src={job.afterSrc}
                      alt={job.afterAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-deep/90 backdrop-blur-md px-2.5 py-1 rounded-[var(--radius-card)] text-accent font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase border border-border/50">
                      {job.category}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-2">
                        {job.title}
                      </h3>
                      <p className="text-[length:var(--text-small)] font-[family-name:var(--font-body)] text-muted-foreground leading-relaxed line-clamp-3">
                        {job.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border flex flex-col gap-2 font-[family-name:var(--font-body)]">
                      <div className="flex items-center justify-between text-[length:var(--text-small)] text-muted-foreground">
                        <span>Turnaround:</span>
                        <span className="text-foreground font-medium">{job.turnaround}</span>
                      </div>
                      <div className="flex items-center justify-between text-[length:var(--text-small)] text-muted-foreground">
                        <span>Shop Location:</span>
                        <span className="text-foreground font-medium">{job.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive Hover Jobs Explorer ─── */}
      <section className="py-[var(--section-space)] bg-background border-b border-border" data-webild-section="JobsHoverList">
        <div className="w-[var(--container)] mx-auto px-4 mb-8">
          <Reveal variant="fade" delay={0.1}>
            <div className="inline-block bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground mb-3">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
                RECENT WORK CATALOG
              </p>
            </div>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
              More Example Repair & Maintenance Jobs
            </h2>
          </Reveal>
        </div>

        <HoverProjectList
          items={HOVER_PROJECT_ITEMS}
          columns={["Vehicle & Job Title", "Category", "Location", "Duration"]}
          cursorLabel="View Job"
          ariaLabel="Recent vehicle jobs list"
        />
      </section>

      {/* ─── Call To Action ─── */}
      <section className="py-[var(--section-space)] bg-card text-card-foreground relative overflow-hidden" data-webild-section="JobsCta">
        <div className="w-[var(--container)] mx-auto px-4 text-center max-w-3xl">
          <Reveal variant="up" delay={0.1}>
            <div className="inline-block bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground mb-4">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase">
                READY FOR YOUR SERVICE?
              </p>
            </div>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] [font-weight:var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground mb-6">
              Bring Your Car to 5xline Inc Today
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.3}>
            <p className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-body)] text-muted-foreground leading-relaxed mb-8">
              Whether you need collision body repair, engine diagnostics, brake maintenance, or routine servicing, our certified mechanics are here to help at our main repair centre in Los Angeles, CA or our Oxnard location at 640 Mountain View Ave, Oxnard, CA 93030.
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.4}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <HydraArrowPill text="Visit Our Shop" href="/#contact" tone="lime" />
              <HydraArrowPill text="Call (805) 607-7765" href="tel:8056077765" tone="deep" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
