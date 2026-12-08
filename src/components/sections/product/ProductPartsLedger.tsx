import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Part = { title: string; type?: string; value?: string };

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

const ProductPartsLedger = ({
  label = "BBBF",
  title = "WHAT WE DO",
  script = "Built around the brief · Villas, Resorts, Restaurants & Cabinetry",
  items = [],
  model,
  media = "image",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg",
  productImageAlt = "Vinaka Villa Canggu outdoor dining set by Bali Best Buy Furniture",
  className,
}: ProductPartsLedgerProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const words = title.trim().split(/\s+/);

  return (
    <section
      aria-label={`${label} ${title}`}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
            <span className="text-accent font-semibold">{label}</span>
            {script && <span className="text-muted-foreground">{script}</span>}
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 flex flex-col">
              <h2 className="text-[length:var(--text-h2)] leading-[1] tracking-[-0.045em] [overflow-wrap:anywhere]">
                {words.map((word, i) => (
                  <div key={i} aria-hidden="true" className="mr-[0.24em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: slow, ease, delay: i * 0.05 }}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h2>
            </div>

            <div className="lg:col-span-4 relative">
              {media === "model" ? (
                <div aria-hidden data-model-anchor className="relative aspect-[16/9] w-full" />
              ) : (
                <motion.div
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: slow, ease, delay: 0.2 }}
                  className="relative aspect-[16/9] w-full overflow-hidden border border-foreground/15 kit-card"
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

          <ul className="mt-8 border-t border-foreground/15">
            {items.map((item, index) => (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow, ease, delay: index * 0.06 }}
                className="flex flex-col gap-2 border-b border-foreground/15 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[length:var(--text-label)] text-muted-foreground w-6">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.2] text-foreground">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-4 pl-10 sm:pl-0 font-mono text-[length:var(--text-small)]">
                  {item.type && <span className="text-muted-foreground">{item.type}</span>}
                  {item.value && <span className="text-accent font-semibold">{item.value}</span>}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProductPartsLedger;
