"use client";

import { motion, useReducedMotion } from "motion/react";

type Button = { text: string; href: string };

type NavbarHairlineRingProps = {
  brand?: string;
  logoSrc?: string;
  button?: Button;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const NavbarHairlineRing = ({
  brand = "BALI BEST BUY",
  logoSrc,
  button = { text: "Discuss Your Brief", href: "#contact" },
}: NavbarHairlineRingProps) => {
  const reduce = useReducedMotion();

  return (
    <motion.nav
      aria-label="Main navigation"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 py-4 text-foreground"
    >
      <div className="mx-auto flex h-14 w-[var(--container)] items-center justify-between gap-4 px-5 kit-glass shadow-xs">
        <a href="#" className="flex min-w-0 items-center gap-2">
          {logoSrc ? (
            <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-5 w-auto object-contain" />
          ) : (
            <span className="truncate font-mono text-[length:var(--text-small)] font-semibold uppercase tracking-[0.12em]">
              {brand}
            </span>
          )}
        </a>

        {button && (
          <a href={button.href} className="btn-primary shrink-0">
            <span className="btn-label">{button.text}</span>
          </a>
        )}
      </div>
    </motion.nav>
  );
};

export default NavbarHairlineRing;
