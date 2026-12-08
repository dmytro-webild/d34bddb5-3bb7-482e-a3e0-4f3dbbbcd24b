import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import Media from "@/components/kit/Media";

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

const AboutBigTypeStack = ({
  title = "MADE TO ORDER",
  script = "A Bali Business · A Custom Approach",
  lines = ["FURNITURE", "BELONGS TO", "THE PLACE", "SINCE 2005"],
  items = [
    {
      title: "Founded by Daniel Tanoni",
      description: "Established in 2005 in Kerobokan, Bali, specializing in bespoke made-to-order furniture shaped by client ideas and project requirements.",
    },
    {
      title: "Furniture Belongs to the Place",
      description: "The brief comes first: dimensions, setting, purpose and people. We develop custom pieces to respond to those requirements, rather than asking spaces to adapt to standard items.",
    },
  ],
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-14yqqu2v.jpg",
  productImageAlt = "Bali Best Buy Furniture company profile heritage",
  ariaLabel,
  className,
}: AboutBigTypeStackProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const fullTitle = [title, ...lines].join(" ");
  const titleWords = title.split(/\s+/);

  return (
    <section
      aria-label={ariaLabel ?? fullTitle}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {script && (
            <div className="flex flex-wrap items-center gap-x-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <motion.p
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="whitespace-nowrap text-muted-foreground"
              >
                {script}
              </motion.p>
            </div>
          )}

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 flex flex-col">
              <h2 className="text-[length:var(--text-h2)] leading-[1.02] tracking-[-0.045em]">
                {titleWords.map((word, index) => (
                  <div key={index} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: slow, ease, delay: index * 0.04 }}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h2>

              <div className="mt-4 flex flex-wrap gap-[0.5em] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-medium">
                {lines.map((line, i) => (
                  <span key={i} className="inline-block border border-accent/30 px-2 py-1 kit-card">
                    {line}
                  </span>
                ))}
              </div>

              {items.length > 0 && (
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {items.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: slow, ease, delay: 0.15 + index * 0.1 }}
                      className="kit-card flex flex-col justify-between p-5 border border-foreground/10"
                    >
                      <h3 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold mb-2 text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 relative">
              {media === "model" ? (
                <div
                  aria-hidden
                  data-model-anchor
                  className="relative mx-auto aspect-[4/3] w-full max-w-[24rem] lg:max-w-none"
                />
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBigTypeStack;
