import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="crosshair" data-card="plain" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="Bali Best Buy"
          button={{
            text: "Kontaktujte nás",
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
              title: "Kolekce",
              links: [
                {
                  text: "Příběh dřeva",
                  href: "#editions"
                },
                {
                  text: "Přehled nábytku",
                  href: "#parts"
                },
                {
                  text: "Ověřená čísla",
                  href: "#metrics"
                }
              ]
            },
            {
              title: "Informace",
              links: [
                {
                  text: "Hodnocení zákazníků",
                  href: "#testimonials"
                },
                {
                  text: "Časté dotazy",
                  href: "#faq"
                },
                {
                  text: "Kontaktujte nás",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "info@balibestbuyfurniture.com",
                  href: "mailto:info@balibestbuyfurniture.com"
                },
                {
                  text: "+420777123456",
                  href: "tel:+420777123456"
                },
                {
                  text: "Světova 524/12, Praha 8",
                  href: "#contact"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Bali Best Buy",
              href: "#hero"
            },
            {
              text: "Ochrana osobních údajů",
              href: "#"
            },
            {
              text: "Obchodní podmínky",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
