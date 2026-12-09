import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description: string };

type AboutBigTypeStackProps = {
  title?: string;
  script?: string;
  lines?: string[];
  items?: Item[];
  founderName?: string;
  founderRole?: string;
  founderQuote?: string;
  founderImageSrc?: string;
  founderImageAlt?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const AboutBigTypeStack = ({
  title = "OUR STORY & FOUNDER",
  script = "Established 2005 · Kerobokan, Bali",
  lines = ["FOUNDED BY DANIEL TANONI", "BRIEF FIRST", "CUSTOM TEAK", "BALI WORKSHOP"],
  founderName = "Daniel Tanoni",
  founderRole = "Founder & Master Director",
  founderQuote = "Furniture belongs to the place. The brief comes first — dimensions, setting, purpose, and the people who will use it. We develop made-to-order furniture to respond directly to those requirements.",
  founderImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796713897275-ezngragf.png",
  founderImageAlt = "Daniel Tanoni, Founder & Master Director of Bali Best Buy Furniture",
  items = [
    {
      title: "20+ Years of Craftsmanship",
      description: "Founded in 2005 by Daniel Tanoni in Kerobokan, Bali, BBBF has grown into a leading made-to-order furniture studio, handcrafting custom solid teak furniture and joinery for luxury private villas, boutique resorts, and fine dining spaces.",
    },
    {
      title: "Furniture Belongs to the Space",
      description: "Every commission begins with the architectural brief—dimensions, layout, spatial purpose, and living style. Rather than asking spaces to adapt to standard mass-produced items, we engineer bespoke pieces that elevate every room.",
    },
    {
      title: "Kerobokan & Lombok Workshops",
      description: "With dedicated artisan workshops in Kerobokan (Bali) and Praya Barat (Lombok), our team manages everything from raw teak kiln-drying and custom joinery to hand-finishing, export packaging, and white-glove installation.",
    },
  ],
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png",
  productImageAlt = "Bali Best Buy Furniture custom teak project showcase",
  ariaLabel,
  className,
}: AboutBigTypeStackProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;

  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header Block */}
        <div className="flex flex-col gap-4">
          {script && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:size-2 before:rounded-full before:bg-tint-2"
            >
              {script}
            </motion.p>
          )}

          <h2 ref={titleRef} className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium">
            <span className="sr-only">{title}</span>
            <div aria-hidden="true">
              {words.map((word, index) => (
                <Fragment key={index}>
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: kit.distance }}
                    animate={shown ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.05 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </div>
          </h2>

          {lines.length > 0 && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, delay: 0.2 }}
              className="mt-2 flex flex-wrap gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground"
            >
              {lines.map((line, i) => (
                <span key={i} className="rounded-full bg-tint-1 px-3.5 py-1 font-medium text-deep">
                  {line}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {/* Founder & Brand Story Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Founder Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="flex flex-col justify-between rounded-[var(--radius-card)] bg-tint-1 p-[clamp(1.5rem,3vw,2.5rem)] text-deep lg:col-span-5"
          >
            <div>
              {/* Founder Portrait */}
              <div className="relative mx-auto mb-6 aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-[var(--radius-image)] bg-muted/20 flex items-center justify-center border border-border/30 shadow-md ring-1 ring-border/30">
                <MotionMedia
                  src={founderImageSrc}
                  alt={founderImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain"
                />
              </div>

              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1 text-center">
                MEET THE FOUNDER
              </p>
              <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] text-center mb-1">
                {founderName}
              </h3>
              <p className="font-mono text-[length:var(--text-small)] opacity-70 text-center mb-6">
                {founderRole}
              </p>
            </div>

            <blockquote className="rounded-[var(--radius)] bg-background/50 p-4 italic text-[length:var(--text-body)] leading-[1.5] text-deep/90 border-l-2 border-foreground">
              "{founderQuote}"
            </blockquote>
          </motion.div>

          {/* Story Cards Column */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 + index * 0.08 }}
                className={cn(
                  "flex flex-col justify-between rounded-[var(--radius-card)] p-[clamp(1.5rem,2.8vw,2.25rem)]",
                  index % 2 === 0 ? "bg-tint-2 text-deep" : "bg-tint-3 text-white"
                )}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] opacity-60 mb-2">
                    <span>STORY 0{index + 1}</span>
                    <span>BALI BEST BUY FURNITURE</span>
                  </div>
                  <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] mb-3">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[length:var(--text-body-lg)] leading-[1.5] opacity-85">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Workshop Showcase Banner */}
        {productImageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="relative mt-12 aspect-[21/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/30 shadow-xs flex items-center justify-center border border-border/40 p-4"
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
      </div>
    </section>
  );
};

export default AboutBigTypeStack;
