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
          colorLabel="MADE TO ORDER SINCE 2005"
          items={[
            {
              name: "Bespoke Made-to-Order Teak Furniture & Custom Joinery for Villas, Resorts & Restaurants"
            }
          ]}
          modelLabel="EST. BALI"
          model="2005"
          introDelay={2.6}
          media="model"
          productImageAlt="Bali Best Buy Furniture custom made to order design"
        />
      </div>

      <div id="about" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="about">
        <AboutBigTypeStack
          title="OUR STORY & FOUNDER"
          lines={[
            "FOUNDED BY DANIEL TANONI",
            "BRIEF FIRST",
            "CUSTOM TEAK",
            "EST. 2005"
          ]}
          script="Established 2005 · Kerobokan, Bali"
          founderName="Daniel Tanoni"
          founderRole="Founder & Master Director"
          founderQuote="Furniture belongs to the place. The brief comes first — dimensions, setting, purpose, and the people who will use it. We develop made-to-order furniture to respond directly to those requirements."
          founderImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796713897275-ezngragf.png"
          founderImageAlt="Daniel Tanoni, Founder & Master Director of Bali Best Buy Furniture"
          items={[
            {
              title: "20+ Years of Craftsmanship",
              description: "Founded in 2005 by Daniel Tanoni in Kerobokan, Bali, BBBF has grown into a leading made-to-order furniture studio, handcrafting custom solid teak furniture and joinery for luxury private villas, boutique resorts, and fine dining spaces."
            },
            {
              title: "Furniture Belongs to the Space",
              description: "Every commission begins with the architectural brief—dimensions, layout, spatial purpose, and living style. Rather than asking spaces to adapt to standard mass-produced items, we engineer bespoke pieces that elevate every room."
            },
            {
              title: "Kerobokan & Lombok Workshops",
              description: "With dedicated artisan workshops in Kerobokan (Bali) and Praya Barat (Lombok), our team manages everything from raw teak kiln-drying and custom joinery to hand-finishing, export packaging, and white-glove installation."
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/male-wood-worker-his-shop-working-with-tools-equipment_23-2150861596.jpg"
          productImageAlt="Male wood worker in his shop working with tools and equipment"
        />
      </div>

      <div id="capabilities" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="capabilities">
        <ProductPartsLedger
          label="BBBF CAPABILITIES"
          title="OUR CAPABILITIES"
          script="Tailored Craftsmanship for Villas, Resorts, Restaurants & Cabinetry"
          items={[
            {
              title: "Villas & Private Homes",
              type: "Dining, Living, Bedroom, Storage & Custom Vanities",
              value: "Made to Order"
            },
            {
              title: "Resorts & Hospitality",
              type: "Guest Suites, Lobby Seating, Reception & Lounges",
              value: "Made to Order"
            },
            {
              title: "Restaurants & Cafes",
              type: "Dining Tables, Solid Teak Chairs, Banquettes & Bars",
              value: "Made to Order"
            },
            {
              title: "Custom Cabinetry",
              type: "Kitchen Cabinets, Wardrobes & Architectural Joinery",
              value: "Made to Order"
            },
            {
              title: "Outdoor & Poolside",
              type: "Daybeds, Sun Loungers & Weatherproof Teak Sets",
              value: "Solid Teak & Rattan"
            },
            {
              title: "Spa & Wellness",
              type: "Massage Beds & Specialist Wellness Furniture",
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
          script="Showcase of Hospitality, Dining & Luxury Villa Projects in Bali & Lombok"
          items={[
            {
              label: "01 / Hiliwatu Resort (Ubud)",
              value: "Made-to-order furniture for guest suites, lobby seating, cafe settings, and poolside outdoor lounges."
            },
            {
              label: "02 / Lokale Resort & Villa (Pererenan)",
              value: "Custom reception desks, front office joinery, and shared lounge furniture within the resort environment."
            },
            {
              label: "03 / Vinaka Villa (Canggu)",
              value: "Integrated interior furniture package featuring dining sets, kitchen cabinetry, lounge seating, and bedroom suites."
            },
            {
              label: "04 / Nasi Lemak Wak Teni (Kuta)",
              value: "Custom dining tables, solid teak chairs, and tailored banquette seating (Interior design by Bali Best Design)."
            },
            {
              label: "05 / Goemerot Restaurant (Denpasar)",
              value: "Custom dining tables and solid teak chairs manufactured for the restaurant space at Trans Studio Mall."
            },
            {
              label: "06 / Boni Beach Restaurant (Lombok)",
              value: "Made-to-order teak dining tables and chairs engineered for seaside coastal outdoor environments."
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
          script="WORKING TOGETHER"
          title="Our Step-by-Step Process: From Brief to Installed Furniture"
          items={[
            {
              name: "Step 01",
              role: "Share Your Brief",
              quote: "Send your drawings, floor plans, reference photos, dimensions, and item quantities to our team via email or WhatsApp."
            },
            {
              name: "Step 02",
              role: "Refine Specifications",
              quote: "We collaborate on design details, wood selection (solid teak, rattan), hardware, finishes, cost estimates, and lead times."
            },
            {
              name: "Step 03",
              role: "Bali Workshop Crafting",
              quote: "Precision manufacturing at our Kerobokan workshop with strict quality control, structural inspection, and fine hand-finishing."
            },
            {
              name: "Step 04",
              role: "Delivery & Installation",
              quote: "We manage protective export packaging, domestic or international logistics coordination, and on-site assembly for your project."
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
          script="Heritage, Workshops & Global Reach"
          items={[
            {
              question: "Where are BBBF's head office and workshops located?",
              answer: "Our primary head office, showroom, and workshop are located at Jl. Persada No. 20, Kerobokan, Badung, Bali 80361, Indonesia. We also operate a secondary workshop in Praya Barat, Lombok Tengah to serve projects across Lombok and Eastern Indonesia."
            },
            {
              question: "Which international and regional reference projects have you completed?",
              answer: "Our reference portfolio includes Shore Amora Resort (Pererenan), Kong Bali Restaurant (Berawa), Villa Kalush (Seminyak), Villa Meru (Seminyak), Bali Island School (Sanur), Kanva Ubud, Olhuveli Luxury Resort (Maldives), Eden Plage Mala (France), Azur Villas (Australia), Cosmocolor (Germany), and Palem Shop (Singapore)."
            },
            {
              question: "What furniture categories do you manufacture?",
              answer: "Our production covers Dining Chairs, Dining Tables, Lounge Chairs, Bar Stools, Sofas, TV Units, Beds, Bunk Beds, Wardrobes, Kitchen Cabinetry, Bathroom Vanities, Outdoor/Poolside Furniture, Spa Beds, Restaurant & Bar Furniture, Reception Counters, and Architectural Doors & Partitions."
            },
            {
              question: "How do we request a custom quote or full digital catalogues?",
              answer: "Contact our team on WhatsApp (+62 811 3090 3088) or email info@balibestbuyfurniture.com with your drawings, dimensions, or furniture list. We will send our complete catalogue directory and a tailored estimate."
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
          script="Let's Talk About Your Furniture Brief"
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
