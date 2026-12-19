import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TestimonialTiltingStoryCards from "@/components/sections/testimonial/TestimonialTiltingStoryCards";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="©5xline Inc"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Your Vehicle, Expertly Maintained at 5xline Inc"
          description="Professional automotive care located at our main repair centre in Los Angeles, CA. Come visit our shop today for a professional inspection."
          primaryButton={{
            text: "Visit Our Shop",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/auto-mechanic-checking-car_1303-14041.jpg?_wi=1"
          imageAlt="Auto mechanic checking car"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Our Commitment"
          title="At 5xline Inc, we don't just fix cars; we restore confidence in your vehicle at our main repair centre in Los Angeles and service locations across Southern California. Our experts ensure your daily commute is safe and reliable every time."
          button={{
            text: "Visit Our Shop",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/auto-mechanic-checking-car_1303-14041.jpg?_wi=2"
          imageAlt="multi location auto repair service shop center buildings in Los Angeles and Ventura"
          locations={[
            {
              title: "Los Angeles Main Repair Center",
              subtitle: "Los Angeles, CA",
              imageSrc: "https://img.b2bpic.net/free-photo/industrial-park-factory-building-warehouse_1417-1916.jpg",
              imageAlt: "Industrial Park, factory building, main repair center in Los Angeles"
            },
            {
              title: "Oxnard Service Center",
              subtitle: "640 Mountain View Ave, Oxnard, CA 93030",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-mechanic-standing-near-cars_23-2147897989.jpg",
              imageAlt: "Cheerful mechanic standing near cars"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Comprehensive Auto Repair Services"
          label="OUR REPAIR SERVICES"
          description="From complete car body repair and collision damage restoration to engine diagnostics and brake maintenance, our skilled mechanics ensure your vehicle looks and performs like new."
          linkText="Visit Our Shop"
          items={[
            {
              title: "Car Body Repair",
              description: "Expert auto body repair, collision restoration, dent & scratch removal, panel beating, and precision paint refinishing.",
              facts: [
                "Collision damage & dent repair",
                "Body panel restoration & alignment",
                "Precision color match paint refinishing"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/employees-working-together-fix-car_482257-76242.jpg",
              imageAlt: "Employees working together to fix car",
              beforeSrc: "https://img.b2bpic.net/free-photo/auto-mechanic-checking-car_1303-14041.jpg",
              beforeAlt: "dented damaged car body collision repair before restoration",
              href: "#contact"
            },
            {
              title: "Engine Diagnostics",
              description: "Full computer scan, error code diagnostics, sensor testing, and engine performance tuning.",
              facts: [
                "OBD-II scanner diagnosis",
                "Check engine light trouble codes",
                "Spark plug & ignition system test"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/hands-mechanic-using-diagnostic-tool_1170-1146.jpg",
              imageAlt: "Hands of mechanic using a diagnostic tool",
              beforeSrc: "https://img.b2bpic.net/free-photo/brutal-tattooed-bearded-mechanic-specialist-repairs-car-engine-which-is-raised-hydraulic-lift-garage-service-station_613910-19599.jpg",
              beforeAlt: "Brutal tattooed bearded mechanic specialist repairs the car engine which is raised on the hydraulic lift in the garage. ",
              href: "#contact"
            },
            {
              title: "Brake Repair & Service",
              description: "Comprehensive brake pad replacement, rotor resurfacing, line bleeding, and ABS system repair.",
              facts: [
                "Brake pad & rotor replacement",
                "Brake fluid flush & bleed",
                "ABS brake safety inspection"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/male-mechanic-working-shop-car_23-2150170035.jpg",
              imageAlt: "Male mechanic working in the shop on a car",
              beforeSrc: "https://img.b2bpic.net/free-photo/miserable-woman-crying-while-calling-help-mobile-phone-after-car-accident_637285-1089.jpg",
              beforeAlt: "Miserable woman crying while calling for help over mobile phone after a car accident",
              href: "#contact"
            },
            {
              title: "Oil & Maintenance",
              description: "Synthetic oil changes, oil filter replacement, fluid top-offs, and 30-point safety checkups.",
              facts: [
                "Full synthetic oil & filter change",
                "Fluid levels check & top-off",
                "Multi-point vehicle inspection"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/car-wheel-with-new-tires-close-up_1303-31692.jpg?_wi=2",
              imageAlt: "Car wheel with new tires close up",
              beforeSrc: "https://img.b2bpic.net/free-photo/top-view-man-repairing-car_23-2150171251.jpg",
              beforeAlt: "Top view man repairing car",
              href: "#contact"
            },
            {
              title: "Tire & Suspension",
              description: "Precision laser wheel alignment, tire rotation, wheel balancing, and strut/shock absorber replacement.",
              facts: [
                "Laser 4-wheel alignment",
                "Tire rotation & high-speed balancing",
                "Shocks & struts safety check"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/new-one-mechanic-holding-tire-repair-garage-replacement-winter-summer-tires_146671-16773.jpg",
              imageAlt: "New one. Mechanic holding a tire at the repair garage. Replacement of winter and summer tires",
              beforeSrc: "https://img.b2bpic.net/free-photo/stopped-white-car-with-punctured-car-tire-roadside_651396-2398.jpg",
              beforeAlt: "Stopped white car with punctured car tire on a roadside",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="By the numbers"
          items={[
            {
              value: "15+",
              label: "Years of experience"
            },
            {
              value: "5000+",
              label: "Vehicles serviced"
            },
            {
              value: "99%",
              label: "Retention rate"
            },
            {
              value: "100%",
              label: "Quality guarantee"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TiltingStoryCards" data-webild-section-id="TiltingStoryCards-1" data-section="testimonial">
        <TestimonialTiltingStoryCards
          label="OUR CUSTOMER FEEDBACK"
          title="What Our Customers Say"
          description="Real feedback from local drivers who trust our vehicle care."
          items={[
            {
              name: "Sarah M.",
              role: "Happy Driver",
              quote: "5xline Inc fixed my brake noise the same day. Transparent pricing and honest mechanics who explained everything.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-woman-signing-paperwork-auto-repair-shop-looking-camera_637285-11547.jpg?_wi=2",
              imageAlt: "Happy woman signing paperwork at auto repair shop and looking at camera"
            },
            {
              name: "Mark W.",
              role: "Regular Visitor",
              quote: "I bring all my vehicles here for routine oil changes and tire rotations. Fast, reliable service every time.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-choosing-car-car-showroom_1303-31980.jpg?_wi=2",
              imageAlt: "Woman choosing a car in a car showroom"
            },
            {
              name: "Emily D.",
              role: "Safety Conscious",
              quote: "They performed a full safety inspection before my road trip. The vehicle ran perfectly for thousands of miles.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-woman-posing_23-2150171294.jpg?_wi=2",
              imageAlt: "Front view smiley woman posing"
            },
            {
              name: "Robert T.",
              role: "Tech Enthusiast",
              quote: "Accurate computer diagnostics solved my engine check light issue fast. Honest pricing and skilled service.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-isolated-showing-emotions-end-gestures_1303-30107.jpg?_wi=2",
              imageAlt: "mechanic holding a wrench"
            },
            {
              name: "Jessica B.",
              role: "Longtime Client",
              quote: "Been bringing my car here for years. Fair quotes, expert transmission repair, and friendly service always.",
              imageSrc: "https://img.b2bpic.net/free-photo/expert-informs-woman-car-motor-costs_482257-96392.jpg?_wi=2",
              imageAlt: "Expert informs woman of car motor costs"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Need Answers?"
          title="Frequently Asked Questions"
          description="Everything you need to know about visiting 5xline Inc."
          button={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "Where is your auto repair shop located?",
              description: "Our main repair facility is located in Los Angeles, CA, with an additional service facility at 640 Mountain View Ave, Oxnard, CA 93030."
            },
            {
              title: "Do I need an appointment?",
              description: "While we accept walk-ins at our Los Angeles main repair center and Oxnard location, scheduling in advance or calling us at (805) 607-7765 ensures faster turnaround."
            },
            {
              title: "Are you open on weekends?",
              description: "We are available Mon-Fri and every second Saturday."
            },
            {
              title: "Do you offer car inspection?",
              description: "Yes, we provide full state and safety inspections."
            },
            {
              title: "What auto repair services do you handle?",
              description: "We provide comprehensive service including car body repair, collision restoration, brake repairs, engine diagnostics, oil changes, tire rotations, and general maintenance."
            },
            {
              title: "How long does a standard oil change take?",
              description: "A standard oil change and multi-point inspection usually takes about 30 to 45 minutes at our shop."
            },
            {
              title: "Do you provide estimates before starting repairs?",
              description: "Yes, we provide honest, transparent written estimates for all services before any work begins on your vehicle."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Contact 5xline Inc"
          address="640 Mountain View Ave, Oxnard, CA 93030 | Oxnard Location: 640 Mountain View Ave, Oxnard, CA 93030"
          phone="(805) 607-7765"
          submitText="Send Message"
          successText="Thank you. Our team will contact you shortly."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-car-mechanic-training-aprentice-car-repair-shop_23-2150367529.jpg",
              imageAlt: "Male car mechanic training aprentice in the car repair shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-wheel-with-new-tires-close-up_1303-31692.jpg?_wi=3",
              imageAlt: "Car wheel with new tires close up"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-preparing-check-list_1170-1643.jpg",
              imageAlt: "Mechanic preparing a check list"
            }
          ]}
          sendingText="Sending message..."
          errorText="Unable to send. Please try again."
          labels={{
            name: "Full Name",
            company: "Vehicle Model",
            email: "Email Address",
            message: "Service Needed"
          }}
        />
      </div>
    </>
  );
}
