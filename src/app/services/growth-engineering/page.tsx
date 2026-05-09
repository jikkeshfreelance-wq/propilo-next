import ServiceTemplate from "@/components/propilo/ServiceTemplate";

export const metadata = {
  title: "Growth Engineering",
  description: "Propilo engineers SEO, content, and performance marketing systems that bring high-intent buyers to your business automatically.",
  alternates: { canonical: "https://propilo.in/services/growth-engineering" },
};

export default function GrowthEngineeringPage() {
  return (
    <ServiceTemplate
      index="S/04"
      eyebrow="Growth Engineering"
      title={
        <>
          Build it.{" "}
          <span className="italic text-muted-foreground">Then make them buy it.</span>
        </>
      }
      lede="Programmatic SEO, technical content, and performance marketing loops. We engineer the systems that bring high-intent buyers to your front door automatically — bypassing the ad-auction arms race."
      heroImage="/images/svc-growth.jpg"
      heroAlt="Abstract iridescent growth curve representing organic traffic scaling"
      metrics={[
        { k: "Traffic lift", v: "3.2×", note: "avg organic growth, 6mo" },
        { k: "Lead volume", v: "+85%", note: "qualified inbound" },
        { k: "CAC reduction", v: "−34%", note: "blended acquisition cost" },
        { k: "Indexable pages", v: "10k+", note: "programmatic SEO" },
      ]}
      capabilities={[
        { code: "01", title: "Programmatic SEO", body: "We engineer thousands of high-quality, data-driven pages targeting every long-tail keyword your buyers search for." },
        { code: "02", title: "Technical Content", body: "High-signal, engineering-grade content that ranks. We write for practitioners and decision-makers, not search engines." },
        { code: "03", title: "Performance Marketing", body: "Data-driven creative and paid acquisition loops. We test, measure, and scale the ads that actually close deals." },
        { code: "04", title: "Conversion Optimization", body: "A/B testing, kinetic UX, and funnel engineering. We turn the traffic you already have into the revenue you actually want." },
        { code: "05", title: "Lifecycle Journeys", body: "Automated email and SMS flows that nurture leads, onboard users, and win back churned accounts." },
        { code: "06", title: "Analytics & Attribution", body: "End-to-end tracking. You'll know exactly which blog post, ad, or keyword generated the revenue." },
      ]}
      process={[
        { code: "P/01", title: "Audit", body: "We analyze your funnel, competitors, and unit economics to find the highest-leverage growth channels." },
        { code: "P/02", title: "Build", body: "We engineer the landing pages, write the content, and configure the attribution systems." },
        { code: "P/03", title: "Scale", body: "We launch the campaigns and programmatic pages, monitoring indexation and initial signals." },
        { code: "P/04", title: "Iterate", body: "Continuous testing and optimization. We double down on what converts and kill what doesn't." },
      ]}
      deliverables={[
        { title: "A scalable acquisition engine", body: "Predictable, compounding traffic and leads that don't depend entirely on paid ads." },
        { title: "High-ranking technical content", body: "Assets that establish your authority and answer the exact questions your buyers have." },
        { title: "Clear attribution dashboards", body: "No more guessing what's working. You see the exact ROI of every growth initiative." },
        { title: "Optimized conversion funnels", body: "Higher lead-to-close rates and lower customer acquisition costs." },
      ]}
      workflows={[
        {
          trigger: "A buyer searches for a highly specific technical solution.",
          agent: "They land on a programmatically generated page tailored exactly to their search intent.",
          outcome: "High-intent traffic bypasses competitors bidding on expensive, generic keywords.",
          lift: "3.2× organic traffic",
        },
        {
          trigger: "A lead downloads a whitepaper but doesn't book a call.",
          agent: "An automated sequence nurtures them with relevant case studies over 3 weeks.",
          outcome: "The lead books a call when they're ready to buy, without manual sales follow-up.",
          lift: "+85% lead volume",
        },
        {
          trigger: "Ad spend increases, but CAC is rising.",
          agent: "We optimize the landing page UX and implement granular conversion tracking.",
          outcome: "More clicks turn into customers, lowering the overall cost to acquire each user.",
          lift: "−34% CAC",
        },
        {
          trigger: "You need to scale content production without sacrificing quality.",
          agent: "We build an AI-assisted content pipeline that generates technical drafts for review.",
          outcome: "Publish velocity increases 5x while maintaining engineering-grade accuracy.",
          lift: "10k+ indexable pages",
        },
      ]}
      faqs={[
        { q: "How long does SEO take to work?", a: "Programmatic SEO can show results in weeks, not months, because we target low-competition, long-tail keywords at scale." },
        { q: "Do you use AI to write content?", a: "We use AI to structure, outline, and scale, but technical content is always reviewed and refined by domain experts." },
        { q: "Can you guarantee rankings?", a: "No one can guarantee Google rankings. We guarantee a technically flawless, high-velocity execution of proven SEO strategies." },
      ]}
      prev={{ to: "/services/hardware-embedded", label: "Hardware & Embedded AI" }}
      next={{ to: "/services/cloud-data", label: "Cloud, Data & Integration" }}
    />
  );
}
