import { Fragment, useState } from "react";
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
  script = "Heritage, Workshops & Global Reach",
  items = [],
  model,
  media = "image",
  ariaLabel,
  className,
}: FaqTrackedRowsProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState<number[]>([0]);
  const words = title.split(/\s+/).filter(Boolean);

  const toggle = (index: number) =>
    setOpen((list) => (list.includes(index) ? list.filter((i) => i !== index) : [...list, index]));

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:grid-cols-12">
        <div className="flex flex-col gap-[clamp(1rem,1.6vw,1.5rem)] lg:sticky lg:top-[clamp(5rem,8vw,7rem)] lg:col-span-5 lg:self-start">
          {script && (
            <motion.p
              {...rise(0)}
              className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:size-2 before:rounded-full before:bg-tint-2"
            >
              {script}
            </motion.p>
          )}

          <h2
            aria-label={title}
            className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium"
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div aria-hidden="true" {...rise(index * 0.04)} className="inline-block">
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
        </div>

        <ul className="border-t border-border lg:col-span-7">
          {items.map((item, index) => {
            const isOpen = open.includes(index);
            return (
              <motion.li key={index} {...rise(Math.min(index, 8) * 0.05)} className="border-b border-border">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[var(--gap)] py-[clamp(1.25rem,2vw,1.6rem)] text-left"
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                        0{index + 1}
                      </span>
                      <span className="min-w-0 text-[length:var(--text-h3)] font-medium leading-[1.3] tracking-[var(--heading-tracking)] text-foreground">
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-base font-normal leading-none text-foreground transition-transform duration-[var(--dur-fast)]",
                        isOpen && "rotate-45"
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: "auto" }}
                      exit={reduce ? undefined : { height: 0 }}
                      transition={{ duration: kit.base * 0.6, ease: kit.easeInOut }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={reduce ? false : { opacity: 0, y: "1rem" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 }}
                        className="pb-[clamp(1.25rem,2vw,1.6rem)] pl-10 pr-6 text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
                      >
                        {item.answer}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqTrackedRows;
