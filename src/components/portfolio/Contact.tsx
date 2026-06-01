import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Email", href: "mailto:hello@example.com" },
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
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">07 — Contact</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          Get in <span className="italic text-cherry">Touch</span>
        </h2>
      </div>

      <div className="grid gap-16 md:grid-cols-[1fr_1fr]">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Name</span>
            <input
              required
              type="text"
              className="mt-3 w-full border-b border-border/60 bg-transparent py-2 text-foreground focus:border-olive focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</span>
            <input
              required
              type="email"
              className="mt-3 w-full border-b border-border/60 bg-transparent py-2 text-foreground focus:border-olive focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Message</span>
            <textarea
              required
              rows={4}
              className="mt-3 w-full resize-none border-b border-border/60 bg-transparent py-2 text-foreground focus:border-olive focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="group inline-flex items-center gap-3 border-b border-cherry pb-1 text-sm tracking-wide text-foreground transition-colors hover:text-cherry disabled:opacity-50"
          >
            {sending ? "Sending" : "Send"}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </motion.form>

        <div className="space-y-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Elsewhere</p>
            <ul className="mt-6 space-y-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="group inline-flex items-baseline gap-4 text-2xl text-foreground transition-colors hover:text-olive md:text-3xl"
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {s.label}
                    </span>
                    <span className="editorial-h italic">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}