import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";

function FloatingField({
  label,
  type = "text",
  textarea = false,
  id,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  id: string;
}) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  const shared =
    "peer block w-full resize-none border-0 border-b border-olive/50 bg-transparent pt-6 pb-2 text-foreground focus:border-olive focus:outline-none focus:ring-0";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          name={id}
          required
          rows={4}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={shared}
        />
      ) : (
        <input
          id={id}
          name={id}
          required
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={shared}
        />
      )}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 origin-left transition-all duration-300 ${
          floated
            ? "top-0 text-[10px] uppercase tracking-[0.3em] text-olive"
            : "top-6 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </label>
    </div>
  );
}

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.96 3.22 9.16 7.69 10.65.56.1.77-.24.77-.54 0-.27-.01-1.16-.02-2.1-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.11 1.16.9-.25 1.86-.37 2.82-.38.96.01 1.92.13 2.82.38 2.15-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.29-5.14 5.57.4.34.76 1.02.76 2.06 0 1.49-.01 2.69-.01 3.05 0 .3.2.65.78.54 4.46-1.49 7.68-5.69 7.68-10.65C23.25 5.48 18.27.5 12 .5z" />
      </svg>
    ),
  },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent. I'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">09 — Contact</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 max-w-4xl"
      >
        <h2 className="editorial-h text-3xl md:text-5xl leading-tight">
          Every good product has a team behind it that cared a little too much. I'd like to be part of one of those teams.{" "}
          <span className="italic text-cherry">Let's Build Something Together</span>
        </h2>
        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Open for internships — let's talk.
        </p>
      </motion.div>

      <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-10"
        >
          <FloatingField id="name" label="Name" />
          <FloatingField id="email" label="Email" type="email" />
          <FloatingField id="message" label="Message" textarea />

          <button
            type="submit"
            disabled={sending}
            className="group inline-flex w-full items-center justify-center gap-3 bg-cherry px-8 py-4 text-sm uppercase tracking-[0.3em] text-white transition-colors hover:bg-cherry/85 disabled:opacity-60 md:w-auto md:min-w-[280px]"
          >
            {sending ? "Sending" : "Send Message"}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </motion.form>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Elsewhere</p>
          <div className="mt-6 flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="block h-8 w-8 text-foreground/70 transition-all duration-300 hover:text-cherry hover:drop-shadow-[0_0_8px_var(--cherry)]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}