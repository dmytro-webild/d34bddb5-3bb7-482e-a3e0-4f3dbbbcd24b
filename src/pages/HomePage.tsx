import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/chair-shell/model.6eabacb60664.glb"
        scale={1.2}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="TEAK 01"
          modelPose={{}}
          colorLabel="Odstín"
          items={[
            {
              name: "Přírodní týk"
            }
          ]}
          modelLabel="Kolekce"
          model="TÝK-001"
          introDelay={2.6}
          media="model"
          productImageAlt="Stůl z masivního týkového dřeva"
        />
      </div>

      <div id="editions" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="editions">
        <AboutBigTypeStack
          title="TEAK"
          lines={[
            "poctivé",
            "balijské",
            "týkové",
            "dřevo"
          ]}
          items={[
            {
              title: "Certifikovaný masiv",
              description: "Pracujeme výhradně s pravým týkovým dřevem z udržitelných balijských zdrojů, které odolá času."
            },
            {
              title: "Tradiční řemeslo",
              description: "Každý stůl i židle vznikají ručně v malých rodinných dílnách bez průmyslových prostředníků."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/handsome-carpenter-working-with-wood_1157-26127.jpg"
          productImageAlt="Handsome carpenter working with a wood"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="Kolekce"
          title="Masiv"
          items={[
            {
              title: "Jídelní židle",
              type: "Masivní týk",
              value: "3 490 Kč"
            },
            {
              title: "Stolky",
              type: "Masivní týk",
              value: "6 800 Kč"
            },
            {
              title: "Osvětlení",
              type: "Ratan",
              value: "1 890 Kč"
            },
            {
              title: "Lavičky",
              type: "Masivní týk",
              value: "4 500 Kč"
            },
            {
              title: "Komody",
              type: "Ruční řezba",
              value: "11 200 Kč"
            },
            {
              title: "Rám postele",
              type: "Masivní týk",
              value: "18 900 Kč"
            },
            {
              title: "Policový regál",
              type: "Masivní týk",
              value: "5 600 Kč"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/beautiful-red-rose-vase-drink-wooden-table-rooftop_23-2147891182.jpg"
          productImageAlt="Beautiful red rose vase and drink on wooden table at rooftop"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="Tradice"
          title="v detailu"
          items={[
            {
              label: "Rodinné dílny",
              value: "Přímá spolupráce s více než 50 prověřenými řemeslnými dílnami na Bali."
            },
            {
              label: "Vybavené domovy",
              value: "Přes 1500 zařízených interiéru a spokojených zákazníků v ČR a SR."
            }
          ]}
          counterFrom={0}
          counterTo={12}
          counterSuffix="r."
          tone="dark"
          model={[
            {
              ry: 342,
              rx: -36,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            },
            {
              ry: 360,
              rx: -54,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/carpenter-makes-pencil-marks-wood-plank_93675-134741.jpg"
          productImageAlt="Carpenter makes pencil marks on a wood plank"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "Jídelní stůl z týku je masivní a krasně zpracovaný. Dodání bylo bez problémů.",
              name: "Klára Marková",
              role: "Byt v Praze"
            },
            {
              quote: "Konferenční stolek z masivu má úžasnou strukturu dřeva. Přesně to, co jsme hledali.",
              name: "Jan Veselý",
              role: "Rodinný dům, Brno"
            },
            {
              quote: "Komoda předčila moje očekávání. Dřevo krásně voní a dílenské zpracování je skvělé.",
              name: "Veronika Procházková",
              role: "Novostavba, Plzeň"
            },
            {
              quote: "Osobitý nábytek s duší. Postel vyrobená na míru je poctivý kus nábytku.",
              name: "Tomáš Svoboda",
              role: "Chata v Krkonoších"
            },
            {
              quote: "Ratanová svítidla vytvořila v obývacím pokoji skvělou útulnou atmosféru.",
              name: "Petra Nováková",
              role: "Interiér v Olomouci"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Časté dotazy"
          items={[
            {
              question: "Jak pečovat o masivní týkové dřevo?",
              answer: "Pravidelně utírejte prach jemným vlhkým hadříkem. Pro zachování hřejivého odstínu a ochrany povrchu doporučujeme jednou za rok nanést kvalitní přírodní týkový olej."
            },
            {
              question: "Jaká je běžná doba dodání nábytku?",
              answer: "Kusy skladem doručujeme do 14 dnů po celé České republice. Unikátní nábytek na zakázku vozíme z Bali v pravidelných námořních kontejnerech."
            },
            {
              question: "Jak funguje případné vrácení zboží?",
              answer: "Podle zákona máte 14 dnů na vrácení neužívaného zboží bez udání důvodu. Pokud vám rozměr či odstín nevyhovuje, zorganizujeme bezpečný odvoz přímo od vás."
            },
            {
              question: "Kde si můžeme nábytek prohlédnout osobně?",
              answer: "Navštivte náš showroom na adrese Světova 524/12, Praha 8. Rádi vám ukážeme různé povrchové úpravy i vzorníky masivního týkového dřeva."
            },
            {
              question: "Poskytujete na týkový nábytek záruku?",
              answer: "Ano, na veškerý nábytek poskytujeme standardní dvouletou záruku. Díky vysoké odolnosti týkového dřeva vám však naše kousky budou sloužit desítky let."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Napište nám"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Adresa",
              value: "Světova 524/12, 180 00 Praha 8"
            },
            {
              label: "E-mail",
              value: "info@balibestbuyfurniture.com",
              href: "mailto:info@balibestbuyfurniture.com"
            },
            {
              label: "Telefon",
              value: "+420777123456",
              href: "tel:+420777123456"
            },
            {
              label: "Otevřeno",
              value: "Po–Pá: 9:00–17:00"
            }
          ]}
          nameLabel="Jméno a příjmení"
          emailLabel="E-mailová adresa"
          messageLabel="Vaše zpráva"
          submitText="Odeslat dotaz"
          successText="Děkujeme za zprávu. Ozveme se vám do jednoho pracovního dne."
          sendingText="Odesílám..."
          errorText="Zprávu se nepodařilo odeslat. Zkuste to prosím znovu."
        />
      </div>
    </>
  );
}
