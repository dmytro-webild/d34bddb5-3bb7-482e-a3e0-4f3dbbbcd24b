import { Fragment, useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string; href?: string };

type ContactAnchorDetailsProps = {
  title?: string;
  script?: string;
  details?: Detail[];
  nameLabel?: string;
  emailLabel?: string;
  messageLabel?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: { name: string; email: string; message: string }) => void;
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const ContactAnchorDetails = ({
  title = "DISCUSS YOUR PROJECT",
  script = "Let's Talk About Your Furniture Brief",
  details = [
    { label: "Bali Office & Workshop", value: "Jl. Persada No. 20, Kerobokan, Kuta Utara, Badung, Bali 80361, Indonesia" },
    { label: "Lombok Workshop", value: "Jalan Raya Selong Belanak, Dusun Tenandon, Desa Penujak, Praya Barat, Lombok Tengah, NTB 83572" },
    { label: "WhatsApp", value: "+62 811 3090 3088", href: "https://wa.me/6281130903088" },
    { label: "Email", value: "info@balibestbuyfurniture.com", href: "mailto:info@balibestbuyfurniture.com" },
    { label: "Website", value: "balibestbuyfurniture.com", href: "https://balibestbuyfurniture.com" },
    { label: "Instagram", value: "@balibestbuy_furniture", href: "https://instagram.com/balibestbuy_furniture" },
  ],
  nameLabel = "Your Name",
  emailLabel = "Email Address",
  messageLabel = "Project Details / Furniture List & Measurements",
  submitText = "Send Brief / Inquiry",
  successText = "Thank you. The BBBF team will review your brief and respond promptly.",
  sendingText = "Sending inquiry...",
  errorText = "Message could not be sent. Please try again.",
  onSubmit,
  model,
  media = "image",
  ariaLabel,
  className,
}: ContactAnchorDetailsProps) => {
  const form = useSiteForm((fields) => onSubmit?.({ name: fields.name ?? "", email: fields.email ?? "", message: fields.message ?? "" }));
  const uid = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);

  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  const inputClass = "w-full rounded-[var(--radius)] border border-border bg-card px-4 py-3 text-[length:var(--text-body)] leading-[1.3] text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-foreground";
  const labelClass = "text-[length:var(--text-small)] font-medium leading-[1.2] text-muted-foreground flex flex-col gap-1.5";

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(2.5rem,4vw,3.5rem)] flex flex-col gap-3">
          {script && (
            <motion.p
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:size-2 before:rounded-full before:bg-tint-1"
            >
              {script}
            </motion.p>
          )}

          <h2 aria-label={title} className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] font-medium">
            {words.map((word, i) => (
              <Fragment key={i}>
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : hidden}
                  whileInView={shown}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
        </div>

        {media === "model" && (
          <div aria-hidden data-model-anchor className="relative mx-auto aspect-[16/9] w-full max-w-[var(--container)] mb-8" />
        )}

        <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            {details.map((item, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.06 }}
                className="kit-card flex flex-col p-5 border border-border"
              >
                <span className="font-mono text-[length:var(--text-label)] font-medium uppercase text-muted-foreground mb-1">
                  {item.label}
                </span>
                {item.href ? (
                  <a href={item.href} className="text-[length:var(--text-body-lg)] font-medium leading-[1.3] text-foreground hover:underline">
                    {item.value}
                  </a>
                ) : (
                  <span className="text-[length:var(--text-body)] leading-[1.4] text-foreground">
                    {item.value}
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={reduce ? false : hidden}
            whileInView={shown}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form onSubmit={form.onSubmit} className="kit-card flex flex-col gap-5 p-[clamp(1.5rem,3vw,2.5rem)] border border-border">
              {form.honeypot}
              <label className={labelClass}>
                <span>{nameLabel} *</span>
                <input id={`${uid}-name`} name="name" type="text" required autoComplete="name" className={inputClass} />
              </label>

              <label className={labelClass}>
                <span>{emailLabel} *</span>
                <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" className={inputClass} />
              </label>

              <label className={labelClass}>
                <span>{messageLabel} *</span>
                <textarea id={`${uid}-message`} name="message" rows={4} required className={cn(inputClass, "resize-none")} />
              </label>

              <div className="mt-2 min-h-[2.75rem]">
                {form.sent ? (
                  <p role="status" className="font-mono text-[length:var(--text-body)] font-medium text-foreground">
                    {successText}
                  </p>
                ) : (
                  <button type="submit" disabled={form.sending} aria-live="polite" className="btn-primary w-full">
                    <span className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</span>
                  </button>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactAnchorDetails;
