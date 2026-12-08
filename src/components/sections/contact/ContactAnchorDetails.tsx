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
  script = "Let's Talk About Your Next Furniture Brief",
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
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const form = useSiteForm((fields) => onSubmit?.({ name: fields.name ?? "", email: fields.email ?? "", message: fields.message ?? "" }));
  const words = title.split(" ");

  const field = "w-full border-0 border-b border-foreground/20 bg-transparent py-2 text-[length:var(--text-small)] leading-[1.4] text-foreground outline-none transition-colors duration-300 placeholder:text-foreground/30 focus:border-foreground";

  return (
    <section
      aria-label={ariaLabel ?? title}
      {...modelChapter(media === "model" ? model : undefined)}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="relative mx-auto w-[var(--container)]">
        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {script && (
            <div className="flex flex-wrap items-center gap-x-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <span className="text-accent font-semibold">{script}</span>
            </div>
          )}

          <h2 aria-label={title} className="mt-6 text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] [overflow-wrap:anywhere]">
            {words.map((word, index) => (
              <div key={index} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: slow, ease, delay: index * 0.04 }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 grid gap-4">
              {details.map((item, index) => (
                <div key={index} className="kit-card flex flex-col p-4 border border-foreground/10">
                  <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase text-accent mb-1">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a href={item.href} className="text-[length:var(--text-small)] leading-[1.4] text-foreground hover:underline">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={form.onSubmit} className="flex flex-col gap-6 kit-card p-6 border border-foreground/10">
                {form.honeypot}
                <label className="flex flex-col">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                    {nameLabel} *
                  </span>
                  <input name="name" type="text" required autoComplete="name" className={field} />
                </label>
                <label className="flex flex-col">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                    {emailLabel} *
                  </span>
                  <input name="email" type="email" required autoComplete="email" className={field} />
                </label>
                <label className="flex flex-col">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                    {messageLabel} *
                  </span>
                  <textarea name="message" rows={4} required className={cn(field, "resize-none")} />
                </label>
                <div className="mt-2 min-h-[2.5rem]">
                  {form.sent ? (
                    <p role="status" className="font-mono text-[length:var(--text-small)] text-accent font-semibold">
                      {successText}
                    </p>
                  ) : (
                    <button type="submit" disabled={form.sending} aria-live="polite" className="btn-primary">
                      <span className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactAnchorDetails;
