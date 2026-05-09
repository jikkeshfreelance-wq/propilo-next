import Link from "next/link";
import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";
import ContactCTA from "@/components/propilo/ContactCTA";

export const metadata = {
  title: "Services",
  description: "Propilo capability stack: AI Engineering, Product Engineering, Hardware & Embedded AI, Growth Engineering, Cloud & Data.",
};

const SERVICES = [
  {
    id: "ai-engineering",
    index: "S/01",
    title: "AI Agents & Automation",
    blurb:
      "We replace repetitive manual operations with intelligent agentic workflows. Sales follow-ups, support triage, data extraction — handled 24/7 with zero scaling cost.",
    metric: "−42%",
    metricLabel: "avg operations cost",
  },
  {
    id: "product-engineering",
    index: "S/02",
    title: "Product Engineering",
    blurb:
      "SaaS platforms, mobile apps, and internal tools engineered in weeks. We build AI-native experiences that convert, retain, and scale from day one.",
    metric: "6 wks",
    metricLabel: "avg time to MVP",
  },
  {
    id: "hardware-embedded",
    index: "S/03",
    title: "Hardware & Embedded AI",
    blurb:
      "Smart devices, connected fleets, and edge AI. We put intelligence on the machines that run your business, cutting downtime and enabling new revenue streams.",
    metric: "+18%",
    metricLabel: "uptime gain",
  },
  {
    id: "growth-engineering",
    index: "S/04",
    title: "Growth Engineering",
    blurb:
      "Programmatic SEO, technical content, and performance marketing loops. We engineer the systems that bring high-intent buyers to your front door automatically.",
    metric: "10×",
    metricLabel: "indexable surface",
  },
  {
    id: "cloud-data",
    index: "S/05",
    title: "Cloud, Data & Integration",
    blurb:
      "We unify your scattered data into a single source of truth. Dashboards that don't lie, APIs that don't break, and cloud infrastructure that costs less.",
    metric: "−38%",
    metricLabel: "cloud spend",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <PageShell
        index="02"
        eyebrow="Capability Stack"
        title={
          <>
            Five disciplines.{" "}
            <span className="italic text-muted-foreground">One outcome.</span>
          </>
        }
        lede="We don't sell 'hours' or 'lines of code.' We sell the specific capabilities required to make your business run faster and cheaper. Choose your constraint."
      >
        <section className="border-b border-border">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28">
            <div className="grid lg:grid-cols-12 gap-px bg-border">
              {SERVICES.map((s) => (
                <article
                  key={s.id}
                  className="lg:col-span-12 bg-background p-8 lg:p-12 grid md:grid-cols-12 gap-8 items-center group hover:bg-foreground hover:text-background transition-colors duration-500"
                >
                  <div className="md:col-span-2 font-mono-tech text-[10px] uppercase tracking-[0.3em] opacity-60">
                    {s.index}
                  </div>
                  <div className="md:col-span-5">
                    <h2 className="font-serif-display text-4xl">{s.title}</h2>
                    <p className="font-mono-tech text-sm mt-4 leading-relaxed opacity-80">
                      {s.blurb}
                    </p>
                  </div>
                  <div className="md:col-span-3 text-right md:text-left border-t border-b md:border-y-0 md:border-l border-current/20 py-6 md:py-0 md:pl-8">
                    <div className="font-serif-display text-4xl">
                      {s.metric}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.3em] opacity-60 mt-2">
                      {s.metricLabel}
                    </div>
                  </div>
                  <div className="md:col-span-2 text-right">
                    <Link
                      href={`/services/${s.id}`}
                      className="inline-block font-mono-tech text-[10px] uppercase tracking-[0.25em] border border-current px-5 py-3 hover:bg-background hover:text-foreground transition-colors"
                    >
                      View details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary/40 border-b border-border">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
                [ + ] Compound
              </div>
              <h2 className="font-serif-display text-4xl md:text-5xl mt-6 leading-tight">
                The Compound Retainer.
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-mono-tech text-sm text-muted-foreground leading-relaxed text-balance">
                <span className="text-foreground">{"// "}</span>
                Most studios disappear after launch. We offer a continuous
                engineering partnership. For a flat monthly fee, you get a
                dedicated cross-functional team (AI, full-stack, design) that
                compounds your roadmap month over month. No negotiating scope,
                no hourly billing. Just shipped value.
              </p>
              <div className="mt-10 grid sm:grid-cols-3 gap-6 border-t border-border pt-10">
                <div>
                  <div className="font-serif-display text-2xl">Flat rate</div>
                  <div className="font-mono-tech text-xs text-muted-foreground mt-2">
                    Predictable OPEX. Cancel anytime.
                  </div>
                </div>
                <div>
                  <div className="font-serif-display text-2xl">
                    Full capability
                  </div>
                  <div className="font-mono-tech text-xs text-muted-foreground mt-2">
                    Access to all 5 disciplines.
                  </div>
                </div>
                <div>
                  <div className="font-serif-display text-2xl">Weekly velocity</div>
                  <div className="font-mono-tech text-xs text-muted-foreground mt-2">
                    Artifacts shipped every Friday.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </PageShell>
      <Footer />
    </>
  );
}
