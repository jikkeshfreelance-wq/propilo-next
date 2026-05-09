import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";
import Architecture from "@/components/propilo/Architecture";
import ContactCTA from "@/components/propilo/ContactCTA";

export const metadata = {
  title: "About",
  description: "Propilo is a high-performance AI engineering studio based in Chennai. We build. You profit.",
  alternates: { canonical: "https://propilo.in/about" },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <PageShell
        index="A/01"
        eyebrow="About Propilo"
        title={
          <>
            We build.{" "}
            <span className="italic text-muted-foreground">You profit.</span>
          </>
        }
        lede="We are a high-performance AI engineering studio based in Chennai, shipping to the world. We don't sell hours, we sell capabilities that measurably move your P&L."
      >
        <section className="border-b border-border bg-secondary/40">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28 grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif-display text-4xl">The old model is broken.</h2>
              <p className="mt-6 font-mono-tech text-sm text-muted-foreground leading-relaxed">
                The traditional agency model is incentivized to sell you hours and scope creep. 
                They win when a project takes longer. We win when your business gets faster. 
                We built Propilo to align our incentives directly with your P&L.
              </p>
            </div>
            <div>
              <h2 className="font-serif-display text-4xl">Engineering, not just typing.</h2>
              <p className="mt-6 font-mono-tech text-sm text-muted-foreground leading-relaxed">
                Code is cheap. Architectural decisions that scale without collapsing under their own weight are rare. 
                We bring a systems-engineering mindset to every problem, whether it&apos;s a lead-gen funnel, 
                an AI agent, or an industrial sensor array.
              </p>
            </div>
          </div>
        </section>
        
        <Architecture />
        <ContactCTA />
      </PageShell>
      <Footer />
    </>
  );
}
