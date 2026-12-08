import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { question: string; answer: string };

type FaqTrackedRowsProps = {
  counter?: string;
  title?: string;
  script?: string;
  items?: FaqItem[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const FaqTrackedRows = ({
  title = "REFERENCES & FAQ",
  script = "Bali, Lombok & Global Reach",
  items = [],
  model,
  media = "image",
  ariaLabel,
  className,
}: FaqTrackedRowsProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();
  const id = useId();
  const words = title.split(" ");

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass grid gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:grid-cols-12 lg:gap-[var(--gap)] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <div className="flex flex-col lg:col-span-5">
            {script && (
              <div className="flex flex-wrap items-center gap-x-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
                <span className="text-accent font-semibold">{script}</span>
              </div>
            )}
            <h2 aria-label={title} className="mt-6 max-w-[12em] text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em]">
              {words.map((word, index) => (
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
          </div>

          <ul className="self-start border-t border-foreground/15 lg:col-span-7">
            {items.map((item, index) => {
              const isOpen = open === index;
              return (
                <li key={index} className="border-b border-foreground/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-[clamp(0.5rem,1.4vw,1.25rem)] py-[clamp(1.1rem,1.8vw,1.6rem)] text-left outline-none"
                  >
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="min-w-0 text-balance text-[length:var(--text-h3)] leading-[1.1] tracking-[-0.03em] font-medium">{item.question}</h3>
                    <span className="text-xl leading-none text-muted-foreground">{isOpen ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${id}-${index}`}
                        initial={reduce ? false : { height: 0 }}
                        animate={{ height: "auto" }}
                        exit={reduce ? undefined : { height: 0 }}
                        transition={{ duration: base, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-[clamp(1.1rem,1.8vw,1.6rem)] pl-[calc(2.5rem+clamp(0.5rem,1.4vw,1.25rem))] pr-4">
                          <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FaqTrackedRows;
