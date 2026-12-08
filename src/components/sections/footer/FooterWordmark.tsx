import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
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
  return (
    <footer
      aria-label={title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-hidden pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          <div className="text-[length:clamp(2.5rem,8.5vw,6rem)] font-bold tracking-[-0.05em] uppercase leading-none border-b border-foreground/15 pb-6">
            {title}
          </div>

          {columns.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {columns.map((column, columnIndex) => (
                <div key={columnIndex} className="flex flex-col gap-3">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                    {column.title}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href={link.href}
                          className="btn-link font-sans normal-case tracking-normal text-[length:var(--text-small)] text-muted-foreground hover:text-foreground"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {bottomLinks.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/15 pt-6 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {bottomLinks.map((link, index) => (
                <a key={index} href={link.href} className="hover:text-foreground transition-colors">
                  {link.text}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterWordmark;
