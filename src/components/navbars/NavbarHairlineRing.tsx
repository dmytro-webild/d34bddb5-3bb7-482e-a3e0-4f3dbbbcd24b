"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { useKitMotion } from "@/components/kit/kitMotion";

type NavLink = { text: string; href: string };
type Button = { text: string; href: string };

type NavbarHairlineRingProps = {
  brand?: string;
  logoSrc?: string;
  links?: NavLink[];
  button?: Button;
};

const DEFAULT_LINKS: NavLink[] = [
  { text: "Our Approach", href: "#about" },
  { text: "Capabilities", href: "#capabilities" },
  { text: "Furniture Concepts", href: "#projects" },
  { text: "Process", href: "#process" },
  { text: "FAQ", href: "#faq" },
];

const NavbarHairlineRing = ({
  brand = "BALI BEST BUY",
  logoSrc,
  links = DEFAULT_LINKS,
  button = { text: "Discuss Your Brief", href: "#contact" },
}: NavbarHairlineRingProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useMenuDialog(open, panelRef, close);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: "1.2rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: kit.base, ease: kit.ease, delay },
        };

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: kit.ease, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 py-4 text-foreground pointer-events-none"
      >
        <div className="mx-auto flex h-14 w-[var(--container)] items-center justify-between gap-4 px-5 kit-glass shadow-xs pointer-events-auto">
          <a href="#" className="flex min-w-0 items-center gap-2">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-6 w-auto object-contain" />
            ) : (
              <span className="truncate font-heading text-[length:var(--text-body)] font-medium tracking-[var(--heading-tracking)] text-foreground">
                {brand}
              </span>
            )}
          </a>

          {links && links.length > 0 && (
            <div className="hidden md:flex items-center gap-6 text-[length:var(--text-small)] font-medium">
              {links.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-[var(--dur-fast)]"
                >
                  {link.text}
                </a>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            {button && (
              <a href={button.href} className="btn-primary">
                <span className="btn-label">{button.text}</span>
              </a>
            )}

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="md:hidden flex size-9 items-center justify-center rounded-[var(--radius-button)] bg-muted text-foreground transition-colors duration-300"
            >
              <div
                className={`relative size-5 transition-transform duration-500 ease-[var(--ease-in-out)] ${open ? "rotate-[135deg]" : "rotate-0"}`}
              >
                <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current" />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduce ? 0.2 : kit.base, ease: kit.easeInOut }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-deep pb-[var(--gutter)] pt-[6rem] text-deep-foreground md:hidden"
          >
            <div className="absolute top-4 right-[var(--gutter)]">
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white"
              >
                ✕
              </button>
            </div>
            <nav aria-label="Mobile Navigation" className="mx-auto flex w-[var(--container)] flex-1 flex-col justify-center">
              <ul className="flex flex-col items-start gap-4">
                {links.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a href={item.href} onClick={close} className="block py-[0.2em]">
                      <motion.p
                        {...rise(0.15 + i * 0.05)}
                        className="text-[length:var(--text-h1)] font-medium leading-[1] tracking-[var(--heading-tracking)]"
                      >
                        {item.text}
                      </motion.p>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {button && (
              <motion.div
                {...rise(0.3 + links.length * 0.05)}
                className="mx-auto mt-6 flex w-[var(--container)] flex-col gap-4 border-t border-white/20 pt-6"
              >
                <a href={button.href} onClick={close} className="btn-primary w-full text-center">
                  <span className="btn-label">{button.text}</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarHairlineRing;
