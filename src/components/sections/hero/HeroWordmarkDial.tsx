import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useCoverNext } from "@/components/kit/sectionNeighbour";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { name?: string; imageSrc?: string; imageAlt?: string };

type HeroWordmarkDialProps = {
  title?: string;
  modelPose?: ModelChapter;
  colorLabel?: string;
  items?: Item[];
  modelLabel?: string;
  model?: string;
  introDelay?: number;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ARCH_IMAGES = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545743-th2he4lg.jpg", imageAlt: "Custom Teak Living Suite" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-14yqqu2v.jpg", imageAlt: "Handcrafted Dining Set" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg", imageAlt: "Vinaka Villa Outdoor" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-37k4l0t5.jpg", imageAlt: "Selected Projects Portfolio" },
];

type Geo = { w: number; gap: number };
const DESKTOP: Geo = { w: 18, gap: 1.2 };
const MOBILE: Geo = { w: 48, gap: 3 };
const LOOP_SECONDS = 4.2;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const mod = (v: number, m: number) => ((v % m) + m) % m;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const tileCount = (length: number, geo: Geo) => Math.max(length, Math.ceil((101 + geo.w) / (geo.w + geo.gap)));

const placeTile = (slot: number, x: number, geo: Geo, n: number) => {
  const pitch = geo.w + geo.gap;
  const left = 50 - geo.w / 2;
  const a = -(left + geo.w);
  return left + mod(slot * pitch + x - a, n * pitch) + a;
};

const useDesktop = () => {
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 880px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 880px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return desktop;
};

type TileProps = {
  item: { imageSrc: string; imageAlt?: string };
  index: number;
  n: number;
  geo: Geo;
  x: MotionValue<number>;
  animateIn: boolean;
  delay: number;
  duration: number;
  ease: [number, number, number, number];
};

const Tile = ({ item, index, n, geo, x, animateIn, delay, duration, ease }: TileProps) => {
  const slot = index - Math.floor(n / 2);
  const tx = useTransform(x, (xv) => `${placeTile(slot, xv, geo, n)}cqw`);

  return (
    <motion.div
      style={{ x: tx, width: `${geo.w}cqw` }}
      initial={animateIn ? { y: "110%" } : false}
      animate={{ y: "0%" }}
      transition={{ duration: duration + 0.2, ease, delay }}
      className="absolute inset-y-0 left-0 overflow-hidden rounded-full aspect-[3/4] bg-card will-change-transform shadow-xs"
    >
      <div className="absolute inset-0">
        <MotionMedia
          src={item.imageSrc}
          alt={item.imageAlt ?? ""}
          loading="eager"
          decoding="async"
          initial={animateIn ? { scale: 1.12 } : false}
          animate={{ scale: 1 }}
          transition={{ duration: duration + 0.3, ease, delay }}
          className="size-full object-cover"
        />
      </div>
    </motion.div>
  );
};

const HeroWordmarkDial = ({
  title = "BALI BEST BUY",
  modelPose = {},
  colorLabel = "MADE TO ORDER SINCE 2005",
  items = [{ name: "Bespoke Made-to-Order Teak Furniture & Custom Joinery for Villas, Resorts & Restaurants" }],
  modelLabel = "EST. BALI",
  model = "2005",
  introDelay = 0,
  media = "model",
  productImageSrc = "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545743-th2he4lg.jpg",
  productImageAlt = "Bali Best Buy Furniture custom made to order design",
  ariaLabel,
  className,
}: HeroWordmarkDialProps) => {
  const ref = useRef<HTMLElement>(null);
  useCoverNext(ref);
  const reduce = !!useReducedMotion();
  const desktop = useDesktop();
  const kit = useKitMotion();

  const archImages = [
    { imageSrc: productImageSrc, imageAlt: productImageAlt },
    ...DEFAULT_ARCH_IMAGES,
  ];

  const geo = desktop ? DESKTOP : MOBILE;
  const geoRef = useRef(geo);
  useEffect(() => {
    geoRef.current = geo;
  });

  const n = tileCount(archImages.length, geo);
  const tiles = Array.from({ length: n }, (_, i) => archImages[i % archImages.length]);
  const live = !reduce;
  const animateIn = !reduce;

  const { scrollYProgress: pin } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lift = useTransform(pin, (v) => (live ? easeOut(clamp01(v / 0.6)) : 0));
  const headY = useTransform(lift, (v) => `${-v * 6}rem`);
  const headOpacity = useTransform(lift, (v) => 1 - v * 1.2);
  const stripY = useTransform(pin, (v) => (live ? `${-clamp01(v) * 5}svh` : "0svh"));
  const headStyle = live ? { y: headY, opacity: headOpacity } : undefined;

  const x = useMotionValue(0);
  const startAt = (introDelay + 0.5) * 1000;
  const coverAt = useRef(Infinity);

  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      coverAt.current = el ? el.getBoundingClientRect().top + window.scrollY + window.innerHeight : Infinity;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useAnimationFrame((t, delta) => {
    if (reduce || t < startAt || window.scrollY >= coverAt.current) return;
    const pitch = geoRef.current.w + geoRef.current.gap;
    x.set(mod(x.get() - (delta / 1000) * (pitch / LOOP_SECONDS), n * pitch));
  });

  const rise = (delay: number) =>
    animateIn
      ? {
          initial: { opacity: 0, y: "1.5rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: kit.base, ease: kit.ease, delay },
        }
      : {};

  const subtitle = items[0]?.name;

  return (
    <section
      ref={ref}
      {...modelChapter(media === "model" ? modelPose : undefined)}
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative",
        reduce ? "min-h-svh" : "min-h-[120svh] pb-[calc(10svh+clamp(4rem,10vw,8rem))]",
        className
      )}
    >
      <div className="relative z-10 flex min-h-svh flex-col overflow-hidden bg-background text-foreground pt-[clamp(5rem,10svh,7rem)]">
        <motion.div style={headStyle} className="relative z-10 flex flex-col items-center px-[var(--gutter)] text-center">
          <motion.p
            {...rise(introDelay * 0.1)}
            className="mb-4 font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground flex items-center justify-center gap-2"
          >
            <span className="size-2 rounded-full bg-accent" />
            <span>{colorLabel} · {modelLabel} {model}</span>
          </motion.p>

          <div className="@container flex w-full justify-center">
            <motion.h1
              {...rise(introDelay * 0.1 + 0.05)}
              className="max-w-[14em] text-center text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[var(--heading-tracking)] text-foreground"
            >
              {title}
            </motion.h1>
          </div>

          {subtitle && (
            <motion.p
              {...rise(introDelay * 0.1 + 0.15)}
              className="mt-6 max-w-[34em] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground"
            >
              {subtitle}
            </motion.p>
          )}

          <motion.div {...rise(introDelay * 0.1 + 0.2)} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href="#capabilities" className="btn-primary">
              <span className="btn-label">Our Capabilities</span>
            </a>
            <a href="#contact" className="btn-secondary">
              <span className="btn-label">Discuss Your Brief</span>
            </a>
          </motion.div>
        </motion.div>

        {media === "model" && (
          <div
            data-model-anchor
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] mx-auto size-full opacity-80"
          />
        )}

        <motion.div style={{ y: stripY }} className="relative mt-8 min-h-[16rem] flex-1 lg:mt-12 z-0">
          <div className="@container absolute inset-0 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
            {tiles.map((item, i) => (
              <Tile
                key={`${geo.w}-${n}-${i}`}
                item={item}
                index={i}
                n={n}
                geo={geo}
                x={x}
                animateIn={animateIn}
                delay={0.15 + i * 0.06}
                duration={kit.base}
                ease={kit.ease}
              />
            ))}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroWordmarkDial;
