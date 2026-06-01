import { useState } from "react";
import { motion } from "motion/react";
import { Linkedin, Github, Instagram, Mail, Send } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message launched! 🚀 I'll get back to you soon.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  const socials = [
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "var(--sky)" },
    { icon: Github, href: "#", label: "GitHub", color: "var(--ink)" },
    { icon: Instagram, href: "#", label: "Instagram", color: "var(--coral)" },
    { icon: Mail, href: "#", label: "Email", color: "var(--grape)" },
  ];

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="font-hand text-2xl text-coral">don't be shy</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">
          Let's <span className="text-gradient">Talk!</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Whether it's an internship, a collab, or just a good conversation — I'm always down.
        </p>
      </div>

      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="neo-card mx-auto max-w-2xl space-y-4 p-8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">Your Name</span>
            <input
              required
              type="text"
              placeholder="Cool human"
              className="mt-1 w-full rounded-xl border-2 border-ink bg-background px-4 py-3 focus:outline-none focus:ring-4 focus:ring-grape/30"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Email</span>
            <input
              required
              type="email"
              placeholder="you@somewhere.com"
              className="mt-1 w-full rounded-xl border-2 border-ink bg-background px-4 py-3 focus:outline-none focus:ring-4 focus:ring-grape/30"
            />
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-semibold">Message</span>
          <textarea
            required
            rows={5}
            placeholder="Say hi, pitch a project, or send a meme..."
            className="mt-1 w-full rounded-xl border-2 border-ink bg-background px-4 py-3 focus:outline-none focus:ring-4 focus:ring-grape/30"
          />
        </label>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-coral px-6 py-3.5 text-lg font-bold text-primary-foreground shadow-[6px_6px_0_var(--ink)] transition hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[9px_9px_0_var(--ink)] disabled:opacity-60"
        >
          {sending ? "Launching..." : "Send It"}
          <Send className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </button>
      </motion.form>

      <div className="mt-10 flex justify-center gap-4">
        {socials.map((s) => {
          const Icon = s.icon;
          return (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink shadow-[4px_4px_0_var(--ink)] transition hover:-translate-y-1 hover:rotate-[-6deg] hover:shadow-[6px_6px_0_var(--ink)]"
              style={{ background: s.color, color: s.label === "GitHub" ? "white" : "var(--ink)" }}
              data-cursor-hover
            >
              <Icon className="h-6 w-6" />
            </a>
          );
        })}
      </div>
    </section>
  );
}