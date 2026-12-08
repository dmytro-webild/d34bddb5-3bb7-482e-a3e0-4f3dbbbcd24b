import AboutBigTypeStack from "@/components/sections/about/AboutBigTypeStack";

export default function FounderSection(props: React.ComponentProps<typeof AboutBigTypeStack>) {
  return (
    <AboutBigTypeStack
      title="OUR STORY & FOUNDER"
      lines={[
        "FOUNDED BY DANIEL TANONI",
        "BRIEF FIRST",
        "CUSTOM TEAK",
        "EST. 2005",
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
          description:
            "Founded in 2005 by Daniel Tanoni in Kerobokan, Bali, BBBF has grown into a leading made-to-order furniture studio, handcrafting custom solid teak furniture and joinery for luxury private villas, boutique resorts, and fine dining spaces.",
        },
        {
          title: "Furniture Belongs to the Space",
          description:
            "Every commission begins with the architectural brief—dimensions, layout, spatial purpose, and living style. Rather than asking spaces to adapt to standard mass-produced items, we engineer bespoke pieces that elevate every room.",
        },
        {
          title: "Kerobokan & Lombok Workshops",
          description:
            "With dedicated artisan workshops in Kerobokan (Bali) and Praya Barat (Lombok), our team manages everything from raw teak kiln-drying and custom joinery to hand-finishing, export packaging, and white-glove installation.",
        },
      ]}
      media="image"
      productImageSrc="https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389827-2qjlmizf.jpg"
      productImageAlt="Daniel Tanoni, Founder & Master Director of Bali Best Buy Furniture"
      {...props}
    />
  );
}

