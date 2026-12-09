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
    label: "Private Villa Dining & Living",
    value: "Custom teak dining set, handcrafted chairs, and bespoke living room furniture.",
    location: "SEMINYAK, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389827-2qjlmizf.jpg?_wi=1",
    imageAlt: "Custom teak dining set for private villa"
  },
  {
    label: "Resort Poolside Loungers",
    value: "Weather-resistant teak sun loungers, outdoor daybeds, and poolside side tables.",
    location: "PERERENAN, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389828-zj244nnu.jpg?_wi=1",
    imageAlt: "Teak sun loungers and outdoor pool daybeds"
  },
  {
    label: "Custom Kitchen Cabinetry",
    value: "Bespoke kitchen units, solid timber joinery, and custom storage islands.",
    location: "KEROBOKAN, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389829-5w8uqir0.jpg?_wi=1",
    imageAlt: "Bespoke solid timber kitchen cabinetry"
  },
  {
    label: "Restaurant & Cafe Seating",
    value: "Tailored dining tables, chairs, benches, and guest seating for hospitality.",
    location: "BERAWA, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389828-mphhlqcx.jpg?_wi=1",
    imageAlt: "Custom restaurant dining tables and seating"
  },
  {
    label: "Hotel & Lounge Feature Seating",
    value: "Lobby lounge chairs, reception feature furniture, and executive suites.",
    location: "ULUWATU, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545743-th2he4lg.jpg?_wi=1",
    imageAlt: "Hotel reception lounge chairs and feature furniture"
  },
  {
    label: "Outdoor Villa Terrace Dining",
    value: "Teak outdoor dining set and weather-treated terrace chairs.",
    location: "CANGGU, BALI",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg?_wi=1",
    imageAlt: "Vinaka Villa Canggu outdoor teak dining set"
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
  title = "PROJECTS",
  script = "A selection of our real completed custom furniture projects across luxury villas, resorts, and restaurants.",
  items = DEFAULT_ITEMS,
  counterFrom = 2005,
  counterTo = 2026,
  counterSuffix = "",
  ariaLabel,
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg",
  productImageAlt = "Bali Best Buy Furniture completed project photo",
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
              className="relative my-10 aspect-[21/9] md:aspect-[2.4/1] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/20 border border-border/40 shadow-xs flex items-center justify-center"
            >
              <MotionMedia
                src={productImageSrc}
                alt={productImageAlt ?? ""}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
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
                  <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted/20 flex items-center justify-center border border-border/30">
                    <MotionMedia
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.label}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
