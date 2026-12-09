import { type ModelChapter } from "@/components/kit/modelPose";
import MirrorStage from "@/components/showcase/MirrorStage";
import Reveal from "@/components/kit/Reveal";

type Item = { name?: string; imageSrc?: string; imageAlt?: string };

export type HeroWordmarkDialProps = {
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
  modelSrc?: string;
  ariaLabel?: string;
  className?: string;
};

export default function HeroWordmarkDial({
  title = "BALI BEST BUY",
  colorLabel = "FURNITURE MADE TO ORDER",
  items = [
    {
      name: "Furniture made to order. Custom teak craftsmanship & bespoke joinery for private villas, luxury resorts and restaurants across Bali & worldwide.",
    },
  ],
  modelLabel = "KEROBOKAN, BALI",
  model = "EST. 2005",
  productImageSrc,
  productImageAlt,
  modelSrc,
  ariaLabel = "Bali Best Buy 3D furniture showcase hero",
  className,
}: HeroWordmarkDialProps) {
  const subtitle =
    items[0]?.name ??
    "Furniture made to order. Custom teak craftsmanship & bespoke joinery for private villas, luxury resorts and restaurants across Bali & worldwide.";
  const badgeText = `${colorLabel} · ${modelLabel} ${model}`;

  return (
    <MirrorStage
      modelSrc={modelSrc}
      title={title}
      glow="#000000"
      ariaLabel={ariaLabel}
      className={className}
    >
      <div className="relative pointer-events-none flex min-h-svh w-[var(--container)] mx-auto flex-col justify-between py-[var(--section-space)] z-10">
        {/* Top Header / Badge */}
        <div className="pt-6">
          <Reveal variant="fade" delay={0.1}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] uppercase backdrop-blur-md shadow-xs">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>{badgeText}</span>
            </div>
          </Reveal>
        </div>

        {/* Center / Hero Main Content */}
        <div className="my-auto max-w-3xl py-8">
          <Reveal variant="up" delay={0.2}>
            <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-medium tracking-tight text-foreground sm:text-6xl lg:text-7xl uppercase">
              {title}
            </h1>
          </Reveal>

          <Reveal variant="up" delay={0.35}>
            <p className="mt-4 text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          </Reveal>

          {/* Action Buttons */}
          <Reveal variant="up" delay={0.5}>
            <div className="mt-8 flex flex-wrap items-center gap-4 pointer-events-auto">
              <a href="#capabilities" className="btn-primary">
                <span className="btn-label">Our Capabilities</span>
              </a>
              <a href="#contact" className="btn-secondary">
                <span className="btn-label">Discuss Your Brief</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bottom Bar / Image Preview if available */}
        {productImageSrc && (
          <div className="pb-4 pointer-events-auto">
            <Reveal variant="fade" delay={0.6}>
              <div className="inline-flex items-center gap-3 rounded-[var(--radius-card)] border border-border bg-background/90 p-2.5 backdrop-blur-md shadow-md">
                <img
                  src={productImageSrc}
                  alt={productImageAlt || "Product showcase preview"}
                  className="h-12 w-16 object-cover rounded-[var(--radius-image)]"
                />
                <div className="pr-3 text-left">
                  <span className="block text-[length:var(--text-label)] font-mono text-muted-foreground uppercase">
                    Featured Project
                  </span>
                  <span className="block text-[length:var(--text-small)] font-medium text-foreground">
                    Custom Teak Craftsmanship
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </MirrorStage>
  );
}
