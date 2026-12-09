import { Fragment, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ReferenceItem = {
  name: string;
  location: string;
  type: string;
};

type SelectedReferencesProps = {
  title?: string;
  script?: string;
  baliReferences?: ReferenceItem[];
  internationalReferences?: ReferenceItem[];
  catalogues?: string[];
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_BALI_REFERENCES: ReferenceItem[] = [
  { name: "Villa Kalush", location: "Seminyak, Bali", type: "Private Luxury Villa" },
  { name: "Villa Meru", location: "Seminyak, Bali", type: "Private Residential Villa" },
  { name: "Kong Bali Restaurant", location: "Berawa, Bali", type: "Boutique Dining & Bar" },
  { name: "Shore Amora Resort", location: "Pererenan, Bali", type: "Hospitality & Resort" },
  { name: "Bali Island School", location: "Sanur, Bali", type: "Educational Institution" },
  { name: "Kanva Ubud", location: "Ubud, Bali", type: "Resort & Wellness Retreat" },
];

const DEFAULT_INTL_REFERENCES: ReferenceItem[] = [
  { name: "Olhuveli Luxury Resort", location: "Maldives", type: "Island Resort & Villas" },
  { name: "Infinity Design Group", location: "India", type: "Commercial Architecture" },
  { name: "Cosmocolor", location: "Germany", type: "Design & Interior Retail" },
  { name: "Eden Plage Mala", location: "France", type: "Coastal Beach Club & Dining" },
  { name: "Azur Villas", location: "New South Wales, Australia", type: "Luxury Residential" },
  { name: "Palem Shop", location: "Singapore", type: "Retail Furniture Concept" },
];

const DEFAULT_CATALOGUES = [
  "Signature Collection",
  "Dining Chairs",
  "Dining Tables & Sets",
  "Lounge & Action Chairs",
  "Bar Chairs & Stools",
  "Sofas & Living Room",
  "TV Units & Storage",
  "Beds & Bedroom",
  "Bunk Beds",
  "Wardrobes & Mirror",
  "Kitchens",
  "Bathrooms & Vanities",
  "Outdoor & Poolside",
  "Spa & Massage",
  "Restaurant, Cafe & Bars",
  "Reception & Retail",
  "Doors, Partitions & Wall Panels",
];

export default function SelectedReferences({
  title,
  script,
  baliReferences = DEFAULT_BALI_REFERENCES,
  internationalReferences = DEFAULT_INTL_REFERENCES,
  catalogues = DEFAULT_CATALOGUES,
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170950-pa2ez0m2.png",
  productImageAlt = "Bali Best Buy Furniture completed project reference showcase",
  ariaLabel,
  className,
}: SelectedReferencesProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [activeTab, setActiveTab] = useState<"all" | "bali" | "intl">("all");

  const words = title ? title.split(/\s+/).filter(Boolean) : [];

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title ?? "References"}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        {(title || script) && (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-2">
              <motion.p
                {...rise(0)}
                className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:size-2 before:rounded-full before:bg-tint-1"
              >
                PROJECT ARCHIVE & REFERENCES
              </motion.p>
              {title && (
                <h2 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium">
                  {words.map((word, i) => (
                    <Fragment key={i}>
                      <motion.div {...rise(0.04 + i * 0.04)} className="inline-block">
                        {word}
                      </motion.div>
                      {i < words.length - 1 && " "}
                    </Fragment>
                  ))}
                </h2>
              )}
            </div>

            {script && (
              <motion.p {...rise(0.12)} className="max-w-[32ch] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
                {script}
              </motion.p>
            )}
          </div>
        )}

        {/* Visual Preview Banner */}
        {productImageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className={cn(
              "relative aspect-[21/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/30 shadow-xs flex items-center justify-center border border-border/40 p-4",
              (title || script) ? "my-10" : "mb-10"
            )}
          >
            <MotionMedia
              src={productImageSrc}
              alt={productImageAlt}
              loading="lazy"
              decoding="async"
              className="size-full object-contain"
            />
          </motion.div>
        )}

        {/* Tab Filters */}
        <div className={cn("flex flex-wrap gap-3", (title || script || productImageSrc) ? "mt-8" : "mt-0")}>
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={cn(
              "rounded-full px-5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
              activeTab === "all" ? "bg-foreground text-background font-semibold" : "bg-secondary/50 text-foreground hover:bg-secondary"
            )}
          >
            All References ({baliReferences.length + internationalReferences.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bali")}
            className={cn(
              "rounded-full px-5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
              activeTab === "bali" ? "bg-foreground text-background font-semibold" : "bg-secondary/50 text-foreground hover:bg-secondary"
            )}
          >
            Bali & Indonesia ({baliReferences.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("intl")}
            className={cn(
              "rounded-full px-5 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all cursor-pointer",
              activeTab === "intl" ? "bg-foreground text-background font-semibold" : "bg-secondary/50 text-foreground hover:bg-secondary"
            )}
          >
            International ({internationalReferences.length})
          </button>
        </div>

        {/* Reference Cards Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Bali & Indonesia List */}
          {(activeTab === "all" || activeTab === "bali") && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="flex flex-col justify-between rounded-[var(--radius-card)] bg-secondary/30 border border-border/50 p-[clamp(1.5rem,3vw,2.5rem)] text-foreground"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
                  <span>REGION 01</span>
                  <span>BALI & INDONESIA</span>
                </div>
                <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] mb-6">
                  Bali & Indonesia Projects
                </h3>

                <ul className="divide-y divide-border/40">
                  {baliReferences.map((ref, idx) => (
                    <li key={idx} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-[length:var(--text-body-lg)] font-medium leading-[1.2]">{ref.name}</p>
                        <p className="font-mono text-[length:var(--text-small)] text-muted-foreground mt-0.5">{ref.type}</p>
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] rounded-full border border-border/60 px-3 py-1 shrink-0 ml-4 text-muted-foreground">
                        {ref.location}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* International List */}
          {(activeTab === "all" || activeTab === "intl") && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
              className="flex flex-col justify-between rounded-[var(--radius-card)] bg-secondary/30 border border-border/50 p-[clamp(1.5rem,3vw,2.5rem)] text-foreground"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-4">
                  <span>REGION 02</span>
                  <span>GLOBAL ARCHIVE</span>
                </div>
                <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] mb-6">
                  International Projects
                </h3>

                <ul className="divide-y divide-border/40">
                  {internationalReferences.map((ref, idx) => (
                    <li key={idx} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-[length:var(--text-body-lg)] font-medium leading-[1.2]">{ref.name}</p>
                        <p className="font-mono text-[length:var(--text-small)] text-muted-foreground mt-0.5">{ref.type}</p>
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] rounded-full border border-border/60 px-3 py-1 shrink-0 ml-4 text-muted-foreground">
                        {ref.location}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </div>

        {/* Digital Catalogues & Specification Library */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
          className="mt-10 rounded-[var(--radius-card)] bg-secondary/40 border border-border/50 p-[clamp(1.5rem,3vw,2.5rem)] text-foreground"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                OFFICIAL BBBF CATALOGUE LIBRARY
              </p>
              <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)]">
                Explore Our Furniture Categories
              </h3>
            </div>
            <a href="#contact" className="btn-primary shrink-0 self-start lg:self-auto">
              <span className="btn-label">Request Catalogue & Quote</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {catalogues.map((cat, idx) => (
              <span
                key={idx}
                className="rounded-full bg-background px-4 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium text-foreground border border-border/40"
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
