import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import SelectedReferences from "@/components/sections/references/SelectedReferences";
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
        src="https://storage.googleapis.com/webild/default/models/chair-shell/model.6eabacb60664.glb"
        scale={1.2}
      />

      <LoaderRingProgress />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="BALI BEST BUY"
          modelPose={{ rx: -15, ry: 45, radius: 7.5, scale: 0.95 }}
          colorLabel="FURNITURE MADE TO ORDER"
          items={[
            {
              name: "Furniture made to order. Custom teak craftsmanship & bespoke joinery for private villas, luxury resorts and restaurants across Bali & worldwide."
            }
          ]}
          modelLabel="KEROBOKAN, BALI"
          model="EST. 2005"
          introDelay={2.6}
          media="model"
        />
      </div>

      <div id="about" data-webild-section="AboutBigTypeStack" data-webild-section-id="AboutBigTypeStack-1" data-section="about">
        <AboutBigTypeStack
          title="THE COMPANY & FOUNDER"
          lines={[
            "FURNITURE BELONGS TO THE PLACE",
            "BRIEF FIRST",
            "CUSTOM TEAK",
            "EST. 2005"
          ]}
          script="A Bali Business · A Custom Approach · Est. 2005"
          founderName="Daniel Tanoni"
          founderRole="Founder & Master Director"
          founderQuote="Furniture belongs to the place. The brief comes first: dimensions, setting, purpose and the people who will use it. We develop made-to-order furniture to respond to those requirements, rather than asking spaces to adapt to standard pieces."
          founderImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796713897275-ezngragf.png"
          founderImageAlt="Daniel Tanoni, Founder & Master Director of Bali Best Buy Furniture"
          items={[
            {
              title: "A Bali Business & Custom Approach",
              description: "Founded by Daniel Tanoni in 2005, Bali Best Buy Furniture is based in Kerobokan, Bali and specialises in made-to-order furniture. Our work spans private residences, villas, hotels, resorts, restaurants and commercial environments with clients in Indonesia and overseas."
            },
            {
              title: "The Brief Comes First",
              description: "The brief comes first: dimensions, setting, purpose and the people who will use it. We develop made-to-order furniture to respond to those requirements, rather than asking spaces to adapt to standard pieces."
            },
            {
              title: "Bali & Lombok Workshops",
              description: "From raw teak selection and kiln drying to master hand-carving, joinery assembly and finishing at our Kerobokan (Bali) and Praya Barat (Lombok) workshops, our experienced team brings every brief to life."
            }
          ]}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png"
          productImageAlt="Bali Best Buy Furniture custom teak project showcase"
        />
      </div>

      <div id="capabilities" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="capabilities">
        <ProductPartsLedger
          label="WHAT WE DO"
          title="BUILT AROUND THE BRIEF"
          script="From a single custom piece to coordinated furniture for several rooms across residential and commercial projects"
          items={[
            {
              title: "Villas & Private Homes",
              type: "Dining, living, bedroom and storage pieces",
              value: "Made to Order",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png?_wi=3",
              imageAlt: "Dining, living, bedroom and storage pieces for private villas"
            },
            {
              title: "Resorts & Hospitality",
              type: "Guest rooms, reception, lounges and poolside furniture",
              value: "Made to Order",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170950-pa2ez0m2.png?_wi=3",
              imageAlt: "Guest rooms, reception, lounges and poolside furniture for resorts"
            },
            {
              title: "Restaurants & Cafes",
              type: "Tables, chairs, benches and guest-facing furniture",
              value: "Made to Order",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170952-mn8cvbwg.png?_wi=3",
              imageAlt: "Tables, chairs, benches and guest-facing furniture for restaurants and cafes"
            },
            {
              title: "Custom Cabinetry",
              type: "Kitchens, storage and built-in furniture",
              value: "Made to Order",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170953-obbrmzsj.png?_wi=3",
              imageAlt: "Kitchens, storage and built-in furniture custom cabinetry"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png"
          productImageAlt="Bali Best Buy Furniture custom capabilities overview"
        />
      </div>

      <div id="concepts" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="concepts">
        <MetricsMechanicalHeart
          titleMuted="SELECTED"
          title="FURNITURE"
          script="A curated selection of real completed custom teak furniture projects across villas, resorts & restaurants."
          counterFrom={2005}
          counterTo={2026}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png"
          productImageAlt="Bali Best Buy Furniture completed project showcase"
          items={[
            {
              label: "Custom Teak Dining & Living Suite",
              value: "Solid teak sofa, handcrafted oval dining table, matching dining chairs, and cane mesh sideboard.",
              location: "SEMINYAK, BALI",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png?_wi=4",
              imageAlt: "Custom teak sofa, oval dining table, chairs and cane sideboard set"
            },
            {
              label: "Resort Reception & Lounge Suite",
              value: "Fluted teak curved bar counter, woven rattan lounge armchairs, and organic solid teak coffee table.",
              location: "PERERENAN, BALI",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170950-pa2ez0m2.png?_wi=4",
              imageAlt: "Curved fluted teak reception bar counter and lounge armchairs"
            },
            {
              label: "Hospitality Dining & Booth Seating",
              value: "Custom leather channel-tufted banquette, teak dining table, woven rattan armchairs, and spindle chairs.",
              location: "BERAWA, BALI",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170952-mn8cvbwg.png?_wi=4",
              imageAlt: "Custom leather banquette booth seating and teak dining table"
            },
            {
              label: "Bespoke Teak Kitchen & Cabinetry",
              value: "Full-height solid teak kitchen cabinetry, fluted island, integrated wall oven, and built-in pantry.",
              location: "KEROBOKAN, BALI",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170953-obbrmzsj.png?_wi=4",
              imageAlt: "Custom solid teak kitchen cabinetry and fluted island counter"
            },
            {
              label: "Villa Bedroom & Storage Suite",
              value: "Tailored teak headboards, custom wardrobes, built-in storage, and handcrafted bedroom furniture.",
              location: "ULUWATU, BALI",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170954-x2l139wm.png?_wi=2",
              imageAlt: "Custom teak bedroom furniture suite and villa storage"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="process">
        <TestimonialAxisCounter
          script="A NOTE ON HOW WE WORK"
          title="From Brief to Installed Furniture"
          items={[
            {
              name: "01 Share your brief",
              role: "01 Share your brief",
              quote: "Drawings, reference photos, dimensions and furniture lists. Project requirements begin with a conversation about dimensions, preferred materials, references and how furniture will be used."
            },
            {
              name: "02 Refine specifications",
              role: "02 Refine specifications",
              quote: "Review design direction, materials, quantities and finishes. We collaborate closely to finalize lead times, timber grades, and production quotes."
            },
            {
              name: "03 Manufacture & check",
              role: "03 Manufacture & check",
              quote: "Custom production and attention to quality at the workshop. Skilled craftsman hand-cut, shape, assemble, and inspect every piece in Bali."
            },
            {
              name: "04 Coordinate delivery",
              role: "04 Coordinate delivery",
              quote: "Packaging, delivery and installation as agreed for the project. White-glove handling, protective wrapping, and seamless on-site positioning."
            }
          ]}
          media="image"
        />
      </div>

      <div id="references" data-webild-section="SelectedReferences" data-webild-section-id="SelectedReferences-1" data-section="references">
        <SelectedReferences
          title="SELECTED REFERENCES"
          script="A wider body of work published in BBBF's official project archive across Bali and international markets."
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389828-mphhlqcx.jpg"
          productImageAlt="Bali Best Buy Furniture selected global references"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="COMPANY & FAQ"
          script="Heritage, Workshops & Custom Orders"
          items={[
            {
              question: "What is Bali Best Buy Furniture's design philosophy?",
              answer: "Furniture belongs to the place. The brief comes first: dimensions, setting, purpose and the people who will use it. We develop made-to-order furniture to respond to those requirements, rather than asking spaces to adapt to standard pieces."
            },
            {
              question: "Where are BBBF's office and workshops located?",
              answer: "Our main Bali Office & Workshop is located at Jl. Persada No. 20, Kerobokan, Kuta Utara, Badung, Bali 80361, Indonesia. We also operate a dedicated Lombok Workshop at Jalan Raya Selong Belanak, Dusun Tenandon, Desa Penujak, Praya Barat, Lombok Tengah, NTB 83572."
            },
            {
              question: "Who founded BBBF and when was it established?",
              answer: "Daniel Tanoni established Bali Best Buy Furniture in 2005 with a focus on customized furniture shaped by the client's ideas and project needs. That made-to-order mindset remains central to our work."
            },
            {
              question: "How do we start a made-to-order project or request catalogues?",
              answer: "Share your furniture list, drawings, measurements or reference images with our team via WhatsApp (+62 811 3090 3088) or email (info@balibestbuyfurniture.com) to discuss a tailored solution and receive official catalogues."
            }
          ]}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="LET'S TALK ABOUT YOUR PROJECT"
          script="Made for Your Next Project"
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
              label: "Web",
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
          messageLabel="Share your furniture list, drawings, measurements or reference images"
          submitText="Submit Project Brief"
          successText="Thank you. The BBBF team will review your brief and respond promptly."
          sendingText="Sending inquiry..."
          errorText="Message could not be sent. Please try again."
        />
      </div>
    </>
  );
}
