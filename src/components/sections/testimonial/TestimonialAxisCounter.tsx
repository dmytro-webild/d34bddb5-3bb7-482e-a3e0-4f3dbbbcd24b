import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Testimonial = { quote: string; name: string; role?: string };

type TestimonialAxisCounterProps = {
  script?: string;
  ghost?: string;
  items?: Testimonial[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const TestimonialAxisCounter = ({
  script = "Working Together · From Brief to Furniture",
  items = [
    { quote: "01. SHARE YOUR BRIEF — Drawings, reference photos, dimensions and furniture lists.", name: "Step 01", role: "Brief & Requirements" },
    { quote: "02. REFINE SPECIFICATIONS — Review design direction, materials, quantities and finishes.", name: "Step 02", role: "Materials & Specifications" },
    { quote: "03. MANUFACTURE & CHECK — Custom production and attention to quality at our Bali workshop.", name: "Step 03", role: "Bali Workshop Craftsmanship" },
    { quote: "04. COORDINATE DELIVERY — Packaging, delivery and installation as agreed for the project.", name: "Step 04", role: "Delivery & Installation" },
  ],
  model,
  media = "image",
  ariaLabel,
  className,
}: TestimonialAxisCounterProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: items.length > 1, duration: 30 });
  const [current, setCurrent] = useState(0);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  return (
    <section
      aria-label={ariaLabel ?? "Process"}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {script && (
            <div className="flex items-center gap-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <span className="text-accent font-semibold">{script}</span>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-b border-foreground/15 pb-4">
            <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
              {pad(current + 1)} / {pad(items.length)}
            </span>
            {items.length > 1 && (
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous step"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex size-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next step"
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex size-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  →
                </button>
              </div>
            )}
          </div>

          <div ref={emblaRef} className="mt-8 cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="flex touch-pan-y">
              {items.map((item, index) => (
                <div key={index} className="flex min-w-0 shrink-0 grow-0 basis-full flex-col">
                  <blockquote className="text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[-0.04em]">
                    <p>{item.quote}</p>
                  </blockquote>
                  <div className="mt-6 flex flex-col gap-1">
                    <span className="font-mono text-[length:var(--text-small)] font-semibold text-accent uppercase">
                      {item.name}
                    </span>
                    {item.role && (
                      <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                        {item.role}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialAxisCounter;
