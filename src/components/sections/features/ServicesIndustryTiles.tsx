import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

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

export type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Industry[] = [
  {
    title: "Car Body Repair",
    description: "Expert car body repair, collision damage restoration, panel beating, dent & scratch repair, and precision color paint refinishing.",
    facts: ["Collision damage & dent repair", "Body panel restoration & alignment", "Precision color match paint refinishing"],
    imageSrc: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593833.jpg",
    imageAlt: "Auto service salon doign car wrapping",
    href: "#contact",
  },
  {
    title: "Engine Diagnostics",
    description: "Full computer scan, error code diagnostics, sensor testing, and engine performance tuning.",
    facts: ["OBD-II scanner diagnosis", "Check engine light trouble codes", "Spark plug & ignition system test"],
    imageSrc: "https://img.b2bpic.net/free-photo/car-mechanic-using-laptop-while-running-engine-diagnostic-repair-shop_637285-11553.jpg",
    imageAlt: "Car mechanic using laptop while running engine diagnostic at repair shop",
    href: "#contact",
  },
  {
    title: "Brake Repair & Service",
    description: "Comprehensive brake pad replacement, rotor resurfacing, line bleeding, and ABS system repair.",
    facts: ["Brake pad & rotor replacement", "Brake fluid flush & bleed", "ABS brake safety inspection"],
    imageSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-cleaning-car-s-air-filter-with-air-blow-gun-workshop_637285-4217.jpg",
    imageAlt: "Auto mechanic cleaning cars air filter with air blow gun in a workshop",
    href: "#contact",
  },
  {
    title: "Oil & Maintenance",
    description: "Synthetic oil changes, oil filter replacement, fluid top-offs, and 30-point safety checkups.",
    facts: ["Full synthetic oil & filter change", "Fluid levels check & top-off", "Multi-point vehicle inspection"],
    imageSrc: "https://img.b2bpic.net/free-photo/car-wheel-with-new-tires-close-up_1303-31692.jpg?_wi=1",
    imageAlt: "Car wheel with new tires close up",
    href: "#contact",
  },
  {
    title: "Tire & Suspension",
    description: "Precision laser wheel alignment, tire rotation, wheel balancing, and strut/shock absorber replacement.",
    facts: ["Laser 4-wheel alignment", "Tire rotation & high-speed balancing", "Shocks & struts safety check"],
    imageSrc: "https://img.b2bpic.net/free-photo/male-car-mechanic-working-car-repair-shop_23-2150367555.jpg",
    imageAlt: "Male car mechanic working in the car repair shop",
    href: "#contact",
  },
];

export default function ServicesIndustryTiles({
  label = "OUR REPAIR SERVICES",
  title = "Comprehensive Auto Repair Services",
  description = "From complete car body repair and collision damage restoration to engine diagnostics and brake maintenance, our skilled mechanics ensure your vehicle looks and performs like new.",
  items = defaultItems,
  ariaLabel,
  className,
}: ServicesIndustryTilesProps) {
  const sliderItems: SpatialCardItem[] = items.map((item) => ({
    title: item.title,
    description: item.description || (item.facts && item.facts.length > 0 ? item.facts.join(" • ") : undefined),
    facts: item.facts,
    imageSrc: item.imageSrc || "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593833.jpg",
    imageAlt: item.imageAlt || item.title,
    href: item.href || "#contact",
  }));

  return (
    <SpatialCardSlider
      label={label}
      title={title}
      description={description}
      items={sliderItems}
      prevLabel="Prev"
      nextLabel="Next"
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}
