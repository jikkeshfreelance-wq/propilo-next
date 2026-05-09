import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";
import Console from "@/components/propilo/Console";

export const metadata = {
  title: "Contact",
  description: "Start your project with Propilo. Tell us what you're building, we reply within 24 hours.",
  alternates: { canonical: "https://propilo.in/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <PageShell
        index="C/01"
        eyebrow="Engage"
        title={
          <>
            Start your{" "}
            <span className="italic text-muted-foreground">project.</span>
          </>
        }
        lede="No sales loops, no junior account managers. Tell us the constraints, the goal, and the timeline. We'll tell you if we can hit it."
      >
        <Console />
      </PageShell>
      <Footer />
    </>
  );
}
