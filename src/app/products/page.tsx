import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";
import ProductsComponent from "@/components/propilo/Products";
import ContactCTA from "@/components/propilo/ContactCTA";

export const metadata = {
  title: "Products",
  description: "Propilo Products: Pulse, Flow, and Nexus. AI-powered intelligence, automation, and integration.",
  alternates: { canonical: "https://propilo.in/products" },
};

export default function ProductsPage() {
  return (
    <>
      <Nav />
      <PageShell
        index="P/01"
        eyebrow="Propilo Products"
        title={
          <>
            Tools we built{" "}
            <span className="italic text-muted-foreground">for ourselves.</span>
          </>
        }
        lede="We engineer our own products to solve the friction we encounter building for clients. Then we package them so you can use them too."
      >
        <ProductsComponent />
        <ContactCTA />
      </PageShell>
      <Footer />
    </>
  );
}
