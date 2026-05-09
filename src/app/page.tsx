import Nav from "@/components/propilo/Nav";
import Hero from "@/components/propilo/Hero";
import ProfitEngine from "@/components/propilo/ProfitEngine";
import Services from "@/components/propilo/Services";
import GrowthLoop from "@/components/propilo/GrowthLoop";
import Products from "@/components/propilo/Products";
import Industries from "@/components/propilo/Industries";
import Method from "@/components/propilo/Method";
import ContactCTA from "@/components/propilo/ContactCTA";
import Footer from "@/components/propilo/Footer";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="bg-background">
        <Hero />
        <ProfitEngine />
        <Services />
        <GrowthLoop />
        <Products />
        <Industries />
        <Method />
        <ContactCTA />
      </main>
      <Footer />
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
