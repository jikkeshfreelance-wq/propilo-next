import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";
import IndustriesComponent from "@/components/propilo/Industries";
import ContactCTA from "@/components/propilo/ContactCTA";

export const metadata = {
  title: "Industries",
  description: "Propilo builds domain-specific solutions for Logistics, Financial Services, Healthcare, Manufacturing, Retail, and Media.",
  alternates: { canonical: "https://propilo.in/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Nav />
      <PageShell
        index="I/01"
        eyebrow="Industries"
        title={
          <>
            Domain fluency.{" "}
            <span className="italic text-muted-foreground">Not just engineering.</span>
          </>
        }
        lede="We don't just write code. We understand the regulatory constraints, data schemas, and unit economics of your specific market."
      >
        <IndustriesComponent />
        <ContactCTA />
      </PageShell>
      <Footer />
    </>
  );
}
