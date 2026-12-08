import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };

type FooterColumn = { title: string; links: FooterLink[] };

type FooterWordmarkProps = {
  title?: string;
  columns?: FooterColumn[];
  bottomLinks?: FooterLink[];
  model?: ModelChapter;
  media?: "model" | "image";
  fit?: boolean;
  className?: string;
};

const FooterWordmark = ({
  title = "BALI BEST BUY",
  columns = [],
  bottomLinks = [],
  model,
  media = "image",
  className,
}: FooterWordmarkProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const letters = Array.from(title);
  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  return (
    <footer
      aria-label={`${title} footer`}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden bg-card text-card-foreground pb-[var(--gutter)] pt-[clamp(3rem,6vw,5rem)]", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col">
        {columns.length > 0 && (
          <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {columns.map((column, columnIndex) => (
              <motion.div
                key={columnIndex}
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: columnIndex * 0.08 }}
                className="flex flex-col gap-3"
              >
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium text-muted-foreground">
                  {column.title}
                </p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="btn-link text-[length:var(--text-body)] font-medium text-card-foreground hover:opacity-75 transition-opacity"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}

        {media === "model" && (
          <div aria-hidden data-model-anchor className="relative mx-auto aspect-[16/9] w-full max-w-[var(--container)] my-8" />
        )}

        <div aria-hidden="true" className="mt-[clamp(3rem,8vw,6rem)] border-t border-border/60 pt-6">
          <div className="flex w-full overflow-hidden leading-none">
            {letters.map((char, index) => (
              <motion.span
                key={index}
                initial={reduce ? false : { y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: index * 0.03 }}
                className="inline-block text-[length:clamp(3rem,10vw,8.5rem)] font-medium uppercase tracking-[var(--heading-tracking)] text-foreground/90 whitespace-pre"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        {bottomLinks.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6 font-mono text-[length:var(--text-small)] text-muted-foreground">
            {bottomLinks.map((link, index) => (
              <a key={index} href={link.href} className="hover:text-foreground transition-colors duration-[var(--dur-fast)]">
                {link.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
};

export default FooterWordmark;
