import Link from "next/link";
import Nav from "@/components/propilo/Nav";
import Footer from "@/components/propilo/Footer";
import PageShell from "@/components/propilo/PageShell";

export const metadata = {
  title: "Not Found",
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <PageShell
        index="404"
        eyebrow="System Error"
        title={
          <>
            Page not found.{" "}
            <span className="italic text-muted-foreground">Dead end.</span>
          </>
        }
        lede="The page you're looking for doesn't exist, has been moved, or is temporarily offline."
      >
        <section className="border-b border-border">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-28 text-center">
             <Link
                href="/"
                className="btn-liquid border border-foreground px-10 py-5 text-xs uppercase tracking-[0.25em] inline-flex items-center gap-3"
              >
                Return to Homepage
                <span aria-hidden>→</span>
              </Link>
          </div>
        </section>
      </PageShell>
      <Footer />
    </>
  );
}
