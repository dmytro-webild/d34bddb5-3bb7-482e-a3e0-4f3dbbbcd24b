import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fact = { label: string; value: string; location?: string; imageSrc?: string; imageAlt?: string };

const DEFAULT_ITEMS: Fact[] = [
  {
    label: "Custom Teak Dining & Living Suite",
    value: "Solid teak sofa, handcrafted oval dining table, matching dining chairs, and cane mesh sideboard.",
    location: "SEMINYAK, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png?_wi=1",
    imageAlt: "Custom teak sofa, oval dining table, chairs and cane sideboard set"
  },
  {
    label: "Resort Reception & Lounge Suite",
    value: "Fluted teak curved bar counter, woven rattan lounge armchairs, and organic solid teak coffee table.",
    location: "PERERENAN, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170950-pa2ez0m2.png?_wi=1",
    imageAlt: "Curved fluted teak reception bar counter and lounge armchairs"
  },
  {
    label: "Hospitality Dining & Booth Seating",
    value: "Custom leather channel-tufted banquette, teak dining table, woven rattan armchairs, and spindle chairs.",
    location: "BERAWA, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170952-mn8cvbwg.png?_wi=1",
    imageAlt: "Custom leather banquette booth seating and teak dining table"
  },
  {
    label: "Bespoke Teak Kitchen & Cabinetry",
    value: "Full-height solid teak kitchen cabinetry, fluted island, integrated wall oven, and built-in pantry.",
    location: "KEROBOKAN, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170953-obbrmzsj.png?_wi=1",
    imageAlt: "Custom solid teak kitchen cabinetry and fluted island counter"
  },
  {
    label: "Villa Bedroom & Storage Suite",
    value: "Tailored teak headboards, custom wardrobes, built-in storage, and handcrafted bedroom furniture.",
    location: "ULUWATU, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170954-x2l139wm.png?_wi=1",
    imageAlt: "Custom teak bedroom furniture suite and villa storage"
  }
];

type MetricsMechanicalHeartProps = {
  titleMuted?: string;
  title?: string;
  script?: string;
  ghost?: string;
  items?: Fact[];
  counterFrom?: number;
  counterTo?: number;
  counterSuffix?: string;
  ariaLabel?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  tone?: "light" | "dark";
  className?: string;
};

const MetricsMechanicalHeart = ({
  titleMuted = "SELECTED",
  title = "FURNITURE",
  script = "A curated selection of real completed custom teak furniture projects across villas, resorts & restaurants.",
  items = DEFAULT_ITEMS,
  counterFrom = 2005,
  counterTo = 2026,
  counterSuffix = "",
  ariaLabel,
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png",
  productImageAlt = "Bali Best Buy Furniture completed project showcase",
  className,
}: MetricsMechanicalHeartProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;

  const fullTitle = [titleMuted, title].filter(Boolean).join(" ");
  const words = fullTitle.split(/\s+/).filter(Boolean);

  return (
    <section
      aria-label={ariaLabel ?? fullTitle}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
            >
              <span className="size-2 rounded-full bg-foreground/20" />
              <span>EST. {counterFrom} — {counterTo}{counterSuffix}</span>
            </motion.p>

            <h2 ref={titleRef} className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium">
              <span className="sr-only">{fullTitle}</span>
              <div aria-hidden="true">
                {words.map((word, index) => (
                  <Fragment key={index}>
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: kit.distance }}
                      animate={shown ? { opacity: 1, y: 0 } : undefined}
                      transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.05 }}
                      className={cn("inline-block", index === 0 && titleMuted ? "text-muted-foreground" : "text-foreground")}
                    >
                      {word}
                    </motion.div>
                    {index < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </div>
            </h2>
          </div>

          {script && (
            <p className="max-w-[30ch] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {script}
            </p>
          )}
        </div>

        {media === "model" ? (
          <div aria-hidden data-model-anchor className="relative mx-auto aspect-[16/9] w-full max-w-[var(--container)] my-8" />
        ) : (
          productImageSrc && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
              className="relative my-10 aspect-[21/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/30 border border-border/40 shadow-xs flex items-center justify-center p-4"
            >
              <MotionMedia
                src={productImageSrc}
                alt={productImageAlt ?? ""}
                loading="lazy"
                decoding="async"
                className="size-full object-contain"
              />
            </motion.div>
          )
        )}

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.06 }}
              className="group flex flex-col justify-between bg-transparent p-0 text-foreground transition-all duration-[var(--dur-fast)]"
            >
              <div>
                {item.imageSrc && (
                  <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-secondary/30 flex items-center justify-center border border-border/30 p-2">
                    <MotionMedia
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.label}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                  <span>0{index + 1}</span>
                  <span>{item.location ?? "DESIGN CONCEPT"}</span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[var(--heading-tracking)] text-foreground mb-2 group-hover:text-muted-foreground transition-colors">
                  {item.label}
                </h3>
              </div>
              <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground mt-1">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsMechanicalHeart;
