"use client";

import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  message: z.string().trim().min(10, "Please tell us a bit more about your project").max(2000, "Message is too long"),
});

const Console = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((iss) => {
        const key = iss.path[0] as string;
        if (key && !fieldErrors[key]) fieldErrors[key] = iss.message;
      });
      setErrors(fieldErrors);
      toast.error("Please fill in all fields correctly.");
      return;
    }
    setErrors({});

    // Build mailto link with form data
    const subject = encodeURIComponent(`New Project Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nProject Details:\n${form.message}`
    );
    window.location.href = `mailto:hello@propilo.in?subject=${subject}&body=${body}`;

    setSubmitted(true);
    toast.success("Opening your email client — send the pre-filled message to reach us.");
  };

  if (submitted) {
    return (
      <section id="console" className="relative border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28">
          <div className="border border-border bg-background p-10 md:p-16 text-center max-w-2xl mx-auto reveal">
            <div className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
              [ ✓ ] Message prepared
            </div>
            <h3 className="font-serif-display text-4xl md:text-5xl mt-6 leading-tight">
              Thanks.{" "}
              <span className="italic text-muted-foreground">Check your email client.</span>
            </h3>
            <p className="mt-6 font-mono-tech text-sm text-muted-foreground">
              We&apos;ve pre-filled a message to{" "}
              <span className="text-foreground">hello@propilo.in</span>. Just hit send and a real human will reply within 24 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 font-mono-tech text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Send another message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="console" className="relative border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-3 text-[10px] uppercase tracking-[0.32em] text-muted-foreground reveal">
            [ 04 ] Contact
          </div>
          <div className="md:col-span-9 reveal">
            <h2 className="font-serif-display text-5xl md:text-7xl leading-[0.95] tracking-tight">
              Tell us about{" "}
              <span className="italic text-muted-foreground">your project.</span>
            </h2>
            <p className="mt-6 max-w-xl font-mono-tech text-sm text-muted-foreground leading-relaxed">
              Share some details and we&apos;ll respond within 24 hours with next steps.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <form
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-8 reveal border border-border bg-background p-6 md:p-10 shadow-[var(--shadow-elevated)] flex flex-col gap-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <label className="flex-1">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Your name
                  </span>
                </div>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  placeholder="Jane Smith"
                  className={`w-full bg-background border ${errors.name ? "border-destructive" : "border-border"} px-4 py-3 font-mono-tech text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors`}
                />
                {errors.name && (
                  <div className="mt-2 font-mono-tech text-xs text-destructive">{errors.name}</div>
                )}
              </label>

              <label className="flex-1">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Your email
                  </span>
                </div>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  placeholder="you@company.com"
                  className={`w-full bg-background border ${errors.email ? "border-destructive" : "border-border"} px-4 py-3 font-mono-tech text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors`}
                />
                {errors.email && (
                  <div className="mt-2 font-mono-tech text-xs text-destructive">{errors.email}</div>
                )}
              </label>
            </div>

            <label>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Tell us about your project
                </span>
              </div>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={2000}
                rows={5}
                placeholder="What are you building? What problem are you solving? What does success look like?"
                className={`w-full bg-background border ${errors.message ? "border-destructive" : "border-border"} px-4 py-3 font-mono-tech text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none`}
              />
              {errors.message && (
                <div className="mt-2 font-mono-tech text-xs text-destructive">{errors.message}</div>
              )}
            </label>

            <button
              type="submit"
              className="btn-liquid border border-foreground px-8 py-4 text-xs uppercase tracking-[0.22em] self-start"
            >
              Start Your Project →
            </button>
          </form>

          {/* Sidebar: alt contact */}
          <aside className="lg:col-span-4 reveal flex flex-col gap-6">
            <ContactCard
              k="Email us"
              v="hello@propilo.in"
              href="mailto:hello@propilo.in"
            />
            <ContactCard k="Studio" v="Chennai, India" />
            <ContactCard k="Hours" v="Mon–Fri · GMT+5:30" />
            <div className="border border-border p-6">
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                What happens next
              </div>
              <ol className="mt-4 space-y-3 font-mono-tech text-sm text-foreground">
                <li><span className="text-muted-foreground mr-2">01 —</span>We read your message.</li>
                <li><span className="text-muted-foreground mr-2">02 —</span>We reply within 24h.</li>
                <li><span className="text-muted-foreground mr-2">03 —</span>30-min discovery call.</li>
                <li><span className="text-muted-foreground mr-2">04 —</span>Scoped proposal in 5 days.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

const ContactCard = ({ k, v, href }: { k: string; v: string; href?: string }) => {
  const inner = (
    <>
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{k}</div>
      <div className="font-serif-display text-2xl mt-2">{v}</div>
    </>
  );
  return href ? (
    <a href={href} className="border border-border p-6 block hover:bg-secondary/60 transition-colors">{inner}</a>
  ) : (
    <div className="border border-border p-6">{inner}</div>
  );
};

export default Console;
