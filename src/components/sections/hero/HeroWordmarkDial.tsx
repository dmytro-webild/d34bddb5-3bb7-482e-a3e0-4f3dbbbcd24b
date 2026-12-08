import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Colorway = { name: string };

type HeroWordmarkDialProps = {
  title?: string;
  modelPose?: ModelChapter;
  colorLabel?: string;
  items?: Colorway[];
  modelLabel?: string;
  model?: string;
  introDelay?: number;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const HeroWordmarkDial = ({
  title = "BALI BEST BUY",
  modelPose = {},
  colorLabel = "MADE TO ORDER",
  items = [{ name: "Solid Teak & Custom Furniture" }],
  modelLabel = "EST. BALI",
  model = "2005",
  introDelay = 0,
  media = "model",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545743-th2he4lg.jpg",
  productImageAlt = "Bali Best Buy Furniture custom design",
  ariaLabel,
  className,
}: HeroWordmarkDialProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const words = title.trim().split(/\s+/).filter(Boolean);
  const tag = `${modelLabel} ${model} · ${colorLabel}`;

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  return (
    <section
      {...modelChapter(media === "model" ? modelPose : undefined)}
      aria-label={ariaLabel ?? title}
      className={cn("relative min-h-svh overflow-x-clip text-foreground flex items-center pt-[5.5rem] pb-[var(--section-space)]", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass relative z-10 flex flex-col p-[1.5rem] lg:p-[clamp(2.5rem,4vw,4rem)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-foreground/15 pb-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-2"
            >
              <span className="size-2 rounded-full bg-accent" />
              <span>{tag}</span>
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground"
            >
              {colorLabel}
            </motion.div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 flex flex-col">
              <h1
                aria-label={title}
                className="text-balance text-[length:calc(var(--text-h1)*0.95)] font-normal leading-[0.95] tracking-[-0.05em] [overflow-wrap:anywhere]"
              >
                {words.map((word, i) => (
                  <div key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] last:mr-0">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      animate={go ? { y: "0%" } : undefined}
                      transition={{ duration: slow, ease, delay: 0.25 + i * 0.05 }}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h1>

              {items[0]?.name && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: slow, ease, delay: 0.4 }}
                  className="mt-6 text-balance text-[length:var(--text-body-lg)] leading-[1.35] tracking-[-0.025em] text-muted-foreground"
                >
                  {items[0].name}
                </motion.p>
              )}

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={go ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: slow, ease, delay: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a href="#capabilities" className="btn-primary">
                  <span className="btn-label">What We Do</span>
                </a>
                <a href="#contact" className="btn-secondary">
                  <span className="btn-label">Discuss Your Brief</span>
                </a>
              </motion.div>
            </div>

            <div className="lg:col-span-5 relative">
              {media === "model" ? (
                <div
                  data-model-anchor
                  aria-hidden="true"
                  className="relative mx-auto aspect-[4/3] w-full max-w-[24rem] lg:max-w-none"
                />
              ) : (
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.95 }}
                  animate={go ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ duration: slow, ease, delay: 0.3 }}
                  className="relative aspect-[4/3] w-full overflow-hidden border border-foreground/15 kit-card"
                >
                  <Media
                    src={productImageSrc}
                    alt={productImageAlt}
                    loading="eager"
                    decoding="async"
                    className="size-full object-cover"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroWordmarkDial;
