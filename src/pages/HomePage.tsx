import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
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
          description="Professional automotive care for those who value quality and reliability. Come visit our shop today for a professional inspection."
          primaryButton={{
            text: "Visit Our Shop",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/mechanic-working-workshop_1170-2527.jpg"
          imageAlt="person working in bicycle workshop"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Our Commitment"
          title="At 5xline Inc, we don't just fix cars; we restore confidence in your vehicle. Our experts ensure your daily commute is safe and reliable every time."
          button={{
            text: "Visit Our Shop",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881852.jpg"
          imageAlt="Modern automobile mechanic composition"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Comprehensive Industry & Service Solutions"
          linkText="Visit Our Shop"
          items={[
            {
              title: "Data centres",
              description: "State-of-the-art diagnostic testing and server infrastructure maintenance.",
              facts: [
                "Computer scanner codes read",
                "Environmental control analysis",
                "Full system health reports"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/mainframe-devices-racks-room-with-big-data-cyber-internet-content-neon-light-cloud-computing-server-cabinet-modern-communication-storage-hardware-system_90220-1386.jpg",
              imageAlt: "Mainframe devices on racks in room with big data cyber internet content Neon light cloud computing server cabinet modern",
              beforeSrc: "https://img.b2bpic.net/free-photo/lights-lifestyle-lifestyle-lights-pole-street_53876-42266.jpg",
              beforeAlt: "lights lifestyle lifestyle lights pole street",
              href: "#contact"
            },
            {
              title: "Manufacturing",
              description: "Routine machinery maintenance, filter replacements, and regular tune-ups.",
              facts: [
                "Synthetic oil and filter change",
                "Fluid top-offs and belt checks",
                "Comprehensive facility checkup"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/red-steel-tool-box-garage_613910-13498.jpg",
              imageAlt: "Red steel tool box in a garage.",
              beforeSrc: "https://img.b2bpic.net/free-photo/wood-shavings-machine_23-2147773752.jpg",
              beforeAlt: "Wood shavings in machine",
              href: "#contact"
            },
            {
              title: "Logistics",
              description: "Fleet safety, suspension checks, and heavy vehicle braking systems.",
              facts: [
                "Pad and rotor replacement",
                "Brake fluid flush service",
                "Shock and strut inspection"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/white-semi-truck-driving-highway-sunset_23-2151998714.jpg",
              imageAlt: "White semi-truck driving on a highway at sunset",
              beforeSrc: "https://img.b2bpic.net/free-photo/engineer-woman-check-stock-details-tablet-checking-boxes-with-logistics-warehouse_181624-55541.jpg",
              beforeAlt: "Engineer woman check stock details on tablet for checking boxes with logistics in warehouse",
              href: "#contact"
            },
            {
              title: "Agriculture",
              description: "Precision wheel balancing, tire rotation, and field equipment alignment.",
              facts: [
                "Laser wheel alignment service",
                "Tire tread depth evaluation",
                "Pressure sensor calibration"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-shot-sheep-grazing-green-fields-sunset_181624-11278.jpg",
              imageAlt: "Beautiful shot of the sheep grazing in the green fields during sunset",
              beforeSrc: "https://img.b2bpic.net/free-photo/mechanic-working-workshop_1170-2527.jpg",
              beforeAlt: "agricultural field irrigation system before upgrade",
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

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="What Our Customers Say"
          description="Real feedback from local drivers who trust our vehicle care."
          items={[
            {
              name: "Sarah M.",
              role: "Happy Driver",
              quote: "5xline Inc fixed my brake noise the same day. Transparent pricing and honest mechanics who explained everything.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-woman-driver-travelling_1303-25698.jpg",
              imageAlt: "Beautiful woman driver travelling"
            },
            {
              name: "Mark W.",
              role: "Regular Visitor",
              quote: "I bring all my vehicles here for routine oil changes and tire rotations. Fast, reliable service every time.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-car-mechanic-shaking-hands-with-manager-auto-repair-shop_637285-4229.jpg",
              imageAlt: "African American car mechanic shaking hands with a manager in auto repair shop"
            },
            {
              name: "Emily D.",
              role: "Safety Conscious",
              quote: "They performed a full safety inspection before my road trip. The vehicle ran perfectly for thousands of miles.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-woman-posing_23-2150171294.jpg",
              imageAlt: "Front view smiley woman posing"
            },
            {
              name: "Robert T.",
              role: "Tech Enthusiast",
              quote: "Accurate computer diagnostics solved my engine check light issue fast. Honest pricing and skilled service.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-isolated-showing-emotions-end-gestures_1303-30107.jpg",
              imageAlt: "mechanic holding a wrench"
            },
            {
              name: "Jessica B.",
              role: "Longtime Client",
              quote: "Been bringing my car here for years. Fair quotes, expert transmission repair, and friendly service always.",
              imageSrc: "https://img.b2bpic.net/free-photo/expert-informs-woman-car-motor-costs_482257-96392.jpg",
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
              title: "Do I need an appointment?",
              description: "While we accept walk-ins, scheduling ensures faster service."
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
              description: "We provide comprehensive service including brake repairs, engine diagnostics, oil changes, tire rotations, and general maintenance."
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
          submitText="Send Message"
          successText="Thank you. Our team will contact you shortly."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/male-car-mechanic-training-aprentice-car-repair-shop_23-2150367529.jpg",
              imageAlt: "Male car mechanic training aprentice in the car repair shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-servicing-car-engine_1170-1359.jpg",
              imageAlt: "Mechanic servicing a car engine"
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
