import { Fragment, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { quote: string; name: string; role?: string };

type TestimonialAxisCounterProps = {
  script?: string;
  title?: string;
  ghost?: string;
  items?: Testimonial[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const TINTS = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

const TestimonialAxisCounter = ({
  script = "WORKING TOGETHER",
  title = "Our Step-by-Step Process: From Brief to Installed Furniture",
  items = [
    { name: "Step 01", role: "Share Your Brief", quote: "Send your drawings, floor plans, reference photos, dimensions, and item quantities to our team via email or WhatsApp." },
    { name: "Step 02", role: "Refine Specifications", quote: "We collaborate on design details, wood selection (solid teak, rattan), hardware, finishes, cost estimates, and lead times." },
    { name: "Step 03", role: "Bali Workshop Crafting", quote: "Precision manufacturing at our Kerobokan workshop with strict quality control, structural inspection, and fine hand-finishing." },
    { name: "Step 04", role: "Delivery & Installation", quote: "We manage protective export packaging, domestic or international logistics coordination, and on-site assembly for your project." },
  ],
  model,
  media = "image",
  ariaLabel,
  className,
}: TestimonialAxisCounterProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [active, setActive] = useState(0);
  const words = title.split(/\s+/).filter(Boolean);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Process"}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-[clamp(6rem,9vw,8rem)] lg:col-span-5 lg:self-start">
          {script && (
            <motion.p
              {...rise(0)}
              className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:size-2 before:rounded-full before:bg-foreground"
            >
              {script}
            </motion.p>
          )}
          {title && (
            <h2 className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <motion.div {...rise(0.05 + i * 0.04)} className="inline-block">
                    {word}
                  </motion.div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>
          )}

          <ol className="mt-6 hidden flex-col border-t border-border lg:flex">
            {items.map((item, index) => (
              <li key={index} className="border-b border-border">
                <button
                  type="button"
                  aria-current={index === active ? "step" : undefined}
                  onClick={() => setActive(index)}
                  className="flex w-full cursor-pointer items-center justify-between py-3 text-left transition-colors duration-[var(--dur-fast)]"
                >
                  <span className={cn("font-medium text-[length:var(--text-body)]", index === active ? "text-foreground" : "text-muted-foreground")}>
                    {item.role || item.name}
                  </span>
                  <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                    0{index + 1}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.08 }}
              className={cn(
                "flex flex-col justify-between rounded-[var(--radius-card)] p-[clamp(1.5rem,3vw,2.5rem)] transition-all duration-300",
                TINTS[index % TINTS.length],
                index % TINTS.length === 2 ? "text-white" : "text-deep",
                index === active ? "ring-2 ring-foreground/20 scale-[1.01]" : "opacity-90"
              )}
            >
              <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] opacity-70 mb-4">
                <span className="rounded-full border border-current/25 px-3 py-1 font-semibold">
                  {item.name}
                </span>
                <span>STEP 0{index + 1} OF 0{items.length}</span>
              </div>

              {item.role && (
                <h3 className="text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] mb-3">
                  {item.role}
                </h3>
              )}

              <p className="text-[length:var(--text-body-lg)] leading-[1.45] opacity-85">
                {item.quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialAxisCounter;
