import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const TINTS = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

type Part = { title: string; type?: string; value?: string; imageSrc?: string; imageAlt?: string };

type ProductPartsLedgerProps = {
  label?: string;
  title?: string;
  script?: string;
  items?: Part[];
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  className?: string;
};

type CardProps = {
  item: Part;
  index: number;
  last: boolean;
  reduce: boolean;
  fallbackImageSrc?: string;
  fallbackImageAlt?: string;
};

const CapabilityCard = ({ item, index, last, reduce, fallbackImageSrc, fallbackImageAlt }: CardProps) => {
  const kit = useKitMotion();
  const sentinel = useRef<HTMLLIElement>(null);
  const liRef = useRef<HTMLLIElement>(null);
  const inView = useInView(liRef, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: sentinel, offset: ["start end", "start start"] });
  const active = !reduce && !last;
  const scale = useTransform(scrollYProgress, (v) => (active ? 1 - clamp01(v) * 0.05 : 1));
  const dim = useTransform(scrollYProgress, (v) => (active ? clamp01(v) * 0.12 : 0));
  const blur = {
    hidden: { opacity: 0, y: "1.5rem" },
    shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay } }),
  };
  const step = Math.min(index, 6);
  const imageSrc = item.imageSrc || fallbackImageSrc;
  const imageAlt = item.imageAlt || fallbackImageAlt || item.title;

  return (
    <>
      <motion.li
        ref={liRef}
        initial={reduce ? "shown" : "hidden"}
        animate={reduce || inView ? "shown" : "hidden"}
        style={reduce ? undefined : { top: `calc(clamp(4.5rem, 3.4rem + 3vw, 6.5rem) + ${step} * clamp(0.5rem, 0.3rem + 0.6vw, 1rem))` }}
        className={cn("relative", !reduce && "sticky", index > 0 && "mt-[clamp(1rem,2vw,1.5rem)]")}
      >
        <motion.div
          style={{ scale }}
          className={cn(
            "relative origin-top overflow-hidden rounded-[var(--radius-card)]",
            TINTS[index % TINTS.length],
            index % TINTS.length === 2 ? "text-white" : "text-deep"
          )}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-[var(--gap)] gap-y-[clamp(1.5rem,3vw,2.5rem)] p-[clamp(1.25rem,2.6vw,2.5rem)] lg:min-h-[clamp(18rem,24vw,22rem)] lg:grid-cols-12">
            <motion.p
              aria-hidden="true"
              variants={blur}
              custom={0.05}
              className="col-start-1 row-start-1 whitespace-nowrap font-mono text-[length:var(--text-small)] font-medium leading-none tabular-nums opacity-70 lg:col-span-7"
            >
              {String(index + 1).padStart(2, "0")}
            </motion.p>
            {imageSrc && (
              <div className="col-start-2 row-start-1 aspect-[3/4] w-[clamp(5rem,22vw,7rem)] overflow-hidden rounded-[var(--radius-image)] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:aspect-auto lg:h-full lg:min-h-[clamp(14rem,20vw,18rem)] lg:w-full lg:rounded-[var(--radius-image)]">
                <div className="relative h-full w-full overflow-hidden rounded-[var(--radius-image)] bg-background/50 border border-border/30 flex items-center justify-center p-2">
                  <MotionMedia
                    src={imageSrc}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    variants={{ hidden: { scale: 1.05 }, shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease, delay: 0.15 } } }}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            )}
            <div className="col-span-2 row-start-2 flex min-w-0 flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] self-end lg:col-span-7 lg:row-start-2">
              <motion.h3
                variants={blur}
                custom={0.1}
                className="max-w-[16em] text-balance text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
              >
                {item.title}
              </motion.h3>
              {item.type && (
                <motion.p variants={blur} custom={0.18} className="max-w-[40ch] text-[length:var(--text-body-lg)] leading-[1.4] opacity-85">
                  {item.type}
                </motion.p>
              )}
              {item.value && (
                <motion.div variants={blur} custom={0.24}>
                  <span className="whitespace-nowrap rounded-full border border-current/25 px-3 py-[0.45rem] font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)]">
                    {item.value}
                  </span>
                </motion.div>
              )}
            </div>
          </div>
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        </motion.div>
      </motion.li>
      <li ref={sentinel} aria-hidden="true" className="h-0 list-none" />
    </>
  );
};

const DEFAULT_ITEMS: Part[] = [
  {
    title: "Villas & Private Homes",
    type: "Dining, living, bedroom and storage pieces",
    value: "Made to Order",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png?_wi=2",
    imageAlt: "Dining, living, bedroom and storage pieces for private villas"
  },
  {
    title: "Resorts & Hospitality",
    type: "Guest rooms, reception, lounges and poolside furniture",
    value: "Made to Order",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170950-pa2ez0m2.png?_wi=2",
    imageAlt: "Guest rooms, reception, lounges and poolside furniture for resorts"
  },
  {
    title: "Restaurants & Cafes",
    type: "Tables, chairs, benches and guest-facing furniture",
    value: "Made to Order",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170952-mn8cvbwg.png?_wi=2",
    imageAlt: "Tables, chairs, benches and guest-facing furniture for restaurants and cafes"
  },
  {
    title: "Custom Cabinetry",
    type: "Kitchens, storage and built-in furniture",
    value: "Made to Order",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170953-obbrmzsj.png?_wi=2",
    imageAlt: "Kitchens, storage and built-in furniture custom cabinetry"
  }
];

const ProductPartsLedger = ({
  label = "BBBF CAPABILITIES",
  title = "OUR CAPABILITIES",
  script = "Tailored Craftsmanship for Villas, Resorts, Restaurants & Cabinetry",
  items = DEFAULT_ITEMS,
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796823170949-2060ysvw.png",
  productImageAlt = "Bali Best Buy Furniture custom capabilities overview",
  className,
}: ProductPartsLedgerProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      aria-label={`${label} ${title}`}
      {...modelChapter(media === "model" ? model : undefined)}
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            {label && (
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2">
                <span className="size-2 rounded-full bg-foreground" />
                <span>{label}</span>
              </p>
            )}
            <motion.h2
              aria-label={title}
              initial={reduce ? "shown" : "hidden"}
              whileInView="shown"
              viewport={{ once: true, amount: 0.5 }}
              className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium"
            >
              {words.map((word, index) => (
                <Fragment key={index}>
                  <motion.div
                    aria-hidden="true"
                    variants={{
                      hidden: { opacity: 0, y: kit.distance },
                      shown: { opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay: index * 0.04 } },
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </motion.h2>
          </div>
          {script && (
            <p className="max-w-[28ch] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {script}
            </p>
          )}
        </div>

        {media === "model" && (
          <div aria-hidden data-model-anchor className="relative mx-auto aspect-[16/9] w-full max-w-[var(--container)] mb-8" />
        )}

        {items.length > 0 && (
          <ul className="relative list-none p-0">
            {items.map((item, index) => (
              <CapabilityCard
                key={index}
                item={item}
                index={index}
                last={index === items.length - 1}
                reduce={reduce}
                fallbackImageSrc={productImageSrc}
                fallbackImageAlt={productImageAlt}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ProductPartsLedger;
