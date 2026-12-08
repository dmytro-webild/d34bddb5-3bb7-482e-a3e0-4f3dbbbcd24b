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
      <ScrollToneBackdrop />

      <ModelStage
        src="https://img.b2bpic.net/free-photo/wooden-table-with-metal-legs-with-wooden-wall_181624-29981.jpg"
        scale={1.2}
      />

      <LoaderRingProgress />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="BALI BEST BUY"
          modelPose={{ rx: -15, ry: 45, radius: 7.5, scale: 0.95 }}
          colorLabel="MADE TO ORDER"
          items={[
            {
              name: "Solid Teak & Custom Furniture"
            }
          ]}
          modelLabel="EST. BALI"
          model="2005"
          introDelay={2.6}
          media="model"
          productImageAlt="Bali Best Buy Furniture custom design"
        />
      </div>

      <div id="about" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="about">
        <AboutBigTypeStack
          title="MADE TO ORDER"
          lines={[
            "FURNITURE",
            "BELONGS TO",
            "THE PLACE",
            "SINCE 2005"
          ]}
          script="A Bali Business · A Custom Approach"
          items={[
            {
              title: "Founded by Daniel Tanoni",
              description: "Established in 2005 in Kerobokan, Bali, specializing in bespoke made-to-order furniture shaped by client ideas and project requirements."
            },
            {
              title: "Furniture Belongs to the Place",
              description: "The brief comes first: dimensions, setting, purpose and people. We develop custom pieces to respond to those requirements, rather than asking spaces to adapt to standard items."
            }
          ]}
          model={{
            rx: -27,
            ry: 396
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-14yqqu2v.jpg"
          productImageAlt="Bali Best Buy Furniture company profile heritage"
        />
      </div>

      <div id="capabilities" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="capabilities">
        <ProductPartsLedger
          label="BBBF"
          title="WHAT WE DO"
          script="Built around the brief · Villas, Resorts, Restaurants & Cabinetry"
          items={[
            {
              title: "Villas & Private Homes",
              type: "Dining, Living, Bedroom, Storage",
              value: "Made to Order"
            },
            {
              title: "Resorts & Hospitality",
              type: "Guest rooms, Reception, Lounges, Poolside",
              value: "Made to Order"
            },
            {
              title: "Restaurants & Cafes",
              type: "Tables, Chairs, Benches, Guest-facing",
              value: "Made to Order"
            },
            {
              title: "Custom Cabinetry",
              type: "Kitchens, Storage, Built-in Joinery",
              value: "Made to Order"
            },
            {
              title: "Outdoor & Poolside",
              type: "Daybeds, Loungers, Outdoor Dining Sets",
              value: "Teak & Rattan"
            },
            {
              title: "Spa & Wellness",
              type: "Massage Beds & Specialist Furniture",
              value: "Custom Teak"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg"
          productImageAlt="Vinaka Villa Canggu outdoor dining set by Bali Best Buy Furniture"
        />
      </div>

      <div id="projects" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="projects" data-scene>
        <MetricsMechanicalHeart
          titleMuted="SELECTED"
          title="PROJECTS"
          script="Six documented hospitality, residential & dining projects"
          items={[
            {
              label: "01 / Hiliwatu Resort (Ubud)",
              value: "Made-to-order furniture for guest rooms, lobby seating, cafe settings & poolside."
            },
            {
              label: "02 / Lokale Resort & Villa (Pererenan)",
              value: "Furniture for reception, front office & shared lounge settings within the resort environment."
            },
            {
              label: "03 / Vinaka Villa (Canggu)",
              value: "Coordinated dining furniture, kitchen cabinetry, lounge seating, bedroom & storage."
            },
            {
              label: "04 / Nasi Lemak Wak Teni (Kuta)",
              value: "Custom dining tables, chairs & banquette seating (Interior design by Bali Best Design)."
            },
            {
              label: "05 / Goemerot Restaurant (Denpasar)",
              value: "Custom dining tables and chairs made for the restaurant area at Trans Studio Mall."
            },
            {
              label: "06 / Boni Beach Restaurant (Lombok)",
              value: "Made-to-order teak dining tables and chairs produced for a coastal restaurant."
            }
          ]}
          counterFrom={2005}
          counterTo={2026}
          counterSuffix=""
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
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-37k4l0t5.jpg"
          productImageAlt="Bali Best Buy Furniture contents portfolio"
        />
      </div>

      <div id="process" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="process">
        <TestimonialAxisCounter
          script="Working Together · From Brief to Furniture"
          items={[
            {
              quote: "01. SHARE YOUR BRIEF — Drawings, reference photos, dimensions and furniture lists.",
              name: "Step 01",
              role: "Brief & Requirements"
            },
            {
              quote: "02. REFINE SPECIFICATIONS — Review design direction, materials, quantities and finishes.",
              name: "Step 02",
              role: "Materials & Specifications"
            },
            {
              quote: "03. MANUFACTURE & CHECK — Custom production and attention to quality at our Bali workshop.",
              name: "Step 03",
              role: "Bali Workshop Craftsmanship"
            },
            {
              quote: "04. COORDINATE DELIVERY — Packaging, delivery and installation as agreed for the project.",
              name: "Step 04",
              role: "Delivery & Installation"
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
          title="REFERENCES & FAQ"
          script="Bali, Lombok & Global Reach"
          items={[
            {
              question: "Where are BBBF's head office and workshops located?",
              answer: "Our head office, showroom, and primary workshop are located at Jl. Persada No. 20, Kerobokan, Badung, Bali 80361, Indonesia. We also operate a branch workshop in Praya Barat, Lombok Tengah to serve projects across Lombok."
            },
            {
              question: "Which international and regional reference projects have you completed?",
              answer: "Our reference archive includes Shore Amora Resort (Pererenan), Kong Bali Restaurant (Berawa), Villa Kalush (Seminyak), Villa Meru (Seminyak), Bali Island School (Sanur), Kanva Ubud, Olhuveli Luxury Resort (Maldives), Eden Plage Mala (France), Azur Villas (Australia), Cosmocolor (Germany), and Palem Shop (Singapore)."
            },
            {
              question: "What furniture categories can you produce?",
              answer: "Our official catalogues cover Dining Chairs, Dining Tables & Sets, Lounge Chairs, Bar Stools, Sofas, TV Units, Beds, Bunk Beds, Wardrobes, Kitchens, Vanities, Outdoor & Poolside, Spa & Massage, Restaurant/Cafe/Bars, Reception & Retail, and Doors & Partitions."
            },
            {
              question: "How do we request a custom quote or full catalogues?",
              answer: "Contact our team on WhatsApp (+62 811 3090 3088) or email info@balibestbuyfurniture.com with your drawings, dimensions, or furniture list. We will send our catalogue directory and tailored quotation."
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
          title="DISCUSS YOUR PROJECT"
          script="Let's Talk About Your Next Furniture Brief"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Bali Office & Workshop",
              value: "Jl. Persada No. 20, Kerobokan, Kuta Utara, Badung, Bali 80361, Indonesia"
            },
            {
              label: "Lombok Workshop",
              value: "Jalan Raya Selong Belanak, Dusun Tenandon, Desa Penujak, Praya Barat, Lombok Tengah, NTB 83572"
            },
            {
              label: "WhatsApp",
              value: "+62 811 3090 3088",
              href: "https://wa.me/6281130903088"
            },
            {
              label: "Email",
              value: "info@balibestbuyfurniture.com",
              href: "mailto:info@balibestbuyfurniture.com"
            },
            {
              label: "Website",
              value: "balibestbuyfurniture.com",
              href: "https://balibestbuyfurniture.com"
            },
            {
              label: "Instagram",
              value: "@balibestbuy_furniture",
              href: "https://instagram.com/balibestbuy_furniture"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Email Address"
          messageLabel="Project Details / Furniture List & Measurements"
          submitText="Send Brief / Inquiry"
          successText="Thank you. The BBBF team will review your brief and respond promptly."
          sendingText="Sending inquiry..."
          errorText="Message could not be sent. Please try again."
        />
      </div>
    </>
  );
}
