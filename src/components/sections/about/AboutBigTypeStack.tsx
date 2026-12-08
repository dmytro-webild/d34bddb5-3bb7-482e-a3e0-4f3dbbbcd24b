import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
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
  ghost?: string;
  lines?: string[];
  mark?: { line: number; side: "before" | "after" };
  items?: Item[];
  tone?: "light" | "dark";
  backgroundSrc?: string;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const TRAVEL = 0.18;
const SHIFT = (TRAVEL / (1 + 2 * TRAVEL)) * 100;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const AboutBigTypeStack = ({
  title = "OUR APPROACH",
  script = "Made to Order Since 2005 · Kerobokan, Bali",
  lines = ["BRIEF FIRST", "CUSTOM TEAK", "BALI WORKSHOP", "EST. 2005"],
  items = [
    {
      title: "Founded by Daniel Tanoni",
      description: "Established in 2005 in Kerobokan, Bali, specializing in bespoke made-to-order teak furniture, custom joinery, and tailored interior solutions driven by client brief and project requirements.",
    },
    {
      title: "Furniture Belongs to the Space",
      description: "Every project starts with the brief—dimensions, layout, spatial purpose, and architectural style. We design and craft custom furniture to respond directly to those needs rather than asking spaces to adapt to standard mass-produced items.",
    },
  ],
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-14yqqu2v.jpg",
  productImageAlt = "Bali Best Buy Furniture company profile heritage",
  ariaLabel,
  className,
}: AboutBigTypeStackProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;

  const words = title.split(/\s+/).filter(Boolean);

  const grow = useScroll({ target: mediaRef, offset: ["start end", "start start"] });
  const drift = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const clipPath = useTransform(grow.scrollYProgress, (p) => {
    const a = 1 - clamp01(p);
    return `inset(0% calc((100% - var(--container)) / 2 * ${a}) ${a * 20}% calc((100% - var(--container)) / 2 * ${a}) round calc(var(--radius-image) * ${a}))`;
  });
  const y = useTransform(drift.scrollYProgress, (p) => `${-SHIFT + clamp01(p) * 2 * SHIFT}%`);

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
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
                <span key={i} className="rounded-full bg-tint-1 px-3 py-1 font-medium text-deep">
                  {line}
                </span>
              ))}
            </motion.div>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + index * 0.1 }}
                className={cn(
                  "flex flex-col justify-between rounded-[var(--radius-card)] p-[clamp(1.5rem,3vw,2.5rem)] text-deep",
                  index % 2 === 0 ? "bg-tint-1" : "bg-tint-2"
                )}
              >
                <div>
                  <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] opacity-60 mb-2">
                    0{index + 1}
                  </p>
                  <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] mb-4">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[length:var(--text-body)] leading-[1.5] opacity-85">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div ref={mediaRef} className="relative mt-12 min-h-[50svh] w-full lg:min-h-[70svh]">
        {media === "model" ? (
          <div aria-hidden data-model-anchor className="relative mx-auto aspect-[16/9] w-full max-w-[var(--container)]" />
        ) : (
          <motion.div
            style={reduce ? undefined : { clipPath }}
            className="absolute inset-0 overflow-hidden bg-muted will-change-[clip-path]"
          >
            <MotionMedia
              src={productImageSrc}
              alt={productImageAlt}
              loading="lazy"
              decoding="async"
              style={{ y: reduce ? 0 : y, top: `${-TRAVEL * 100}%`, height: `${(1 + 2 * TRAVEL) * 100}%` }}
              className="absolute inset-x-0 w-full object-cover will-change-transform"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AboutBigTypeStack;
