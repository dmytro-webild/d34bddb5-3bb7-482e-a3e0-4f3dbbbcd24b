import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="crosshair" data-card="plain" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="BALI BEST BUY"
          links={[
            { text: "Our Approach", href: "#about" },
            { text: "Capabilities", href: "#capabilities" },
            { text: "Furniture Concepts", href: "#projects" },
            { text: "Process", href: "#process" },
            { text: "References", href: "#references" },
            { text: "FAQ", href: "#faq" },
          ]}
          button={{
            text: "Discuss Your Brief",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="crosshair" data-card="plain" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmark
          title="BALI BEST BUY"
          media="image"
          fit
          columns={[
            {
              title: "What We Do",
              links: [
                {
                  text: "Villas & Private Homes",
                  href: "#capabilities"
                },
                {
                  text: "Resorts & Hospitality",
                  href: "#capabilities"
                },
                {
                  text: "Restaurants & Cafes",
                  href: "#capabilities"
                },
                {
                  text: "Custom Cabinetry",
                  href: "#capabilities"
                }
              ]
            },
            {
              title: "Workshops & Presence",
              links: [
                {
                  text: "Kerobokan, Badung, Bali",
                  href: "#contact"
                },
                {
                  text: "Praya Barat, Lombok Tengah",
                  href: "#contact"
                },
                {
                  text: "Showroom & Manufacturing",
                  href: "#about"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "WhatsApp: +62 811 3090 3088",
                  href: "https://wa.me/6281130903088"
                },
                {
                  text: "info@balibestbuyfurniture.com",
                  href: "mailto:info@balibestbuyfurniture.com"
                },
                {
                  text: "@balibestbuy_furniture",
                  href: "https://instagram.com/balibestbuy_furniture"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Bali Best Buy Furniture (BBBF)",
              href: "#hero"
            },
            {
              text: "Made to Order · Est. 2005 · Bali & Lombok",
              href: "#hero"
            }
          ]}
        />
      </footer>
    </div>
  );
}
