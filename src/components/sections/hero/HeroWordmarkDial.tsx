import { type ModelChapter } from "@/components/kit/modelPose";
import ScreenWellHero from "@/components/showcase/ScreenWellHero";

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
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_TEAK_SCREENS = [
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389827-2qjlmizf.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389828-zj244nnu.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389828-mphhlqcx.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796714389829-5w8uqir0.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545743-th2he4lg.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-14yqqu2v.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-av1zbog1.jpg",
  "https://storage.googleapis.com/webild/users/user_3NBABMUoSs2lUH28RcZUIi9noDW/uploaded-1796710545744-37k4l0t5.jpg",
];

export default function HeroWordmarkDial({
  title = "BALI BEST BUY",
  colorLabel = "MADE TO ORDER SINCE 2005",
  items = [{ name: "Bespoke Made-to-Order Teak Furniture & Custom Joinery for Villas, Resorts & Restaurants" }],
  modelLabel = "EST. BALI",
  model = "2005",
  productImageSrc,
  productImageAlt,
  ariaLabel,
  className,
}: HeroWordmarkDialProps) {
  const subtitle = items[0]?.name ?? "Bespoke Made-to-Order Teak Furniture & Custom Joinery for Villas, Resorts & Restaurants";
  const badgeText = `${colorLabel} · ${modelLabel} ${model}`;
  
  const screens = productImageSrc 
    ? [productImageSrc, ...DEFAULT_TEAK_SCREENS] 
    : DEFAULT_TEAK_SCREENS;

  return (
    <ScreenWellHero
      screens={screens}
      badgeText={badgeText}
      title={title}
      subtitle={subtitle}
      primaryButton={{ text: "Our Capabilities", href: "#capabilities" }}
      secondaryButton={{ text: "Discuss Your Brief", href: "#contact" }}
      length={2.4}
      ariaLabel={ariaLabel}
      className={className}
      productImageSrc={productImageSrc}
      productImageAlt={productImageAlt}
    />
  );
}
