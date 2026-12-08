import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Fact = { label: string; value: string };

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
  script = "Six documented hospitality, residential & dining projects",
  items = [],
  counterFrom = 2005,
  counterTo = 2026,
  counterSuffix = "",
  ariaLabel,
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-37k4l0t5.jpg",
  productImageAlt = "Bali Best Buy Furniture contents portfolio",
  className,
}: MetricsMechanicalHeartProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const fullTitle = [titleMuted, title].filter(Boolean).join(" ");
  const words = fullTitle.split(/\s+/);

  return (
    <section
      aria-label={ariaLabel ?? fullTitle}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
            {script && <span className="text-muted-foreground">{script}</span>}
            <span className="text-accent font-semibold">
              EST. {counterFrom} — {counterTo}{counterSuffix}
            </span>
          </div>

          <h2 className="mt-6 text-[length:var(--text-h2)] leading-[1] tracking-[-0.045em] [overflow-wrap:anywhere]">
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="mr-[0.24em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: slow, ease, delay: i * 0.05 }}
                  className={cn(i === 0 && titleMuted && "text-muted-foreground")}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 relative">
              {media === "model" ? (
                <div aria-hidden data-model-anchor className="relative aspect-[4/3] w-full" />
              ) : (
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: slow, ease, delay: 0.2 }}
                  className="relative aspect-[4/3] w-full overflow-hidden border border-foreground/15 kit-card"
                >
                  <Media
                    src={productImageSrc}
                    alt={productImageAlt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </motion.div>
              )}
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: slow, ease, delay: index * 0.06 }}
                  className="kit-card flex flex-col justify-between p-4 border border-foreground/10"
                >
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase text-accent mb-2">
                    {item.label}
                  </p>
                  <p className="text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsMechanicalHeart;
