import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="5xline Inc"
          navItems={[
            {
              name: "About Us",
              href: "/#about"
            },
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "Our Jobs",
              href: "/our-jobs"
            },
            {
              name: "Testimonials",
              href: "/#testimonial"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          primaryButton={{
            text: "Visit Our Shop",
            href: "/#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to get your car serviced by honest automotive experts? Visit 5xline Inc today at our repair facilities in Los Angeles and Oxnard, CA."
          address="LA: Los Angeles Main Center | Oxnard: 640 Mountain View Ave, Oxnard, CA 93030"
          phone="(805) 607-7765"
          primaryButton={{
            text: "Get Directions",
            href: "/#contact"
          }}
          columns={[
            {
              title: "Location & Phone",
              links: [
                {
                  text: "LA Main Center: Los Angeles, CA",
                  href: "/#contact"
                },
                {
                  text: "Oxnard: 640 Mountain View Ave",
                  href: "/#contact"
                },
                {
                  text: "(805) 607-7765",
                  href: "tel:8056077765"
                }
              ]
            },
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "About Us",
                  href: "/#about"
                },
                {
                  text: "Services",
                  href: "/#services"
                },
                {
                  text: "Our Jobs",
                  href: "/our-jobs"
                },
                {
                  text: "Performance",
                  href: "/#metrics"
                },
                {
                  text: "Reviews",
                  href: "/#testimonial"
                },
                {
                  text: "FAQ",
                  href: "/#faq"
                },
                {
                  text: "Contact",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "Facebook",
                  href: "#"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "X",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="5xline Inc"
          city="Los Angeles, CA"
          timeZone="America/Los_Angeles"
          copyright="© 2026 5xline Inc. All rights reserved."
        />
      </footer>
    </div>
  );
}
