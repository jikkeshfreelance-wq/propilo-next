import ServiceTemplate from "@/components/propilo/ServiceTemplate";

export const metadata = {
  title: "AI Agents & Automation",
  description: "Propilo engineers AI agents that handle sales replies, support triage, and data entry. Lower operations cost, increase margin.",
  alternates: { canonical: "https://propilo.in/services/ai-engineering" },
};

export default function AIEngineeringPage() {
  return (
    <ServiceTemplate
      index="S/01"
      eyebrow="AI Agents & Automation"
      title={
        <>
          Agents that do the work.{" "}
          <span className="italic text-muted-foreground">Not just chat about it.</span>
        </>
      }
      lede="We replace repetitive manual operations with intelligent agentic workflows. Sales follow-ups, support triage, data extraction — handled 24/7 with zero scaling cost. Your team only touches exceptions."
      heroImage="/images/svc-ai.jpg"
      heroAlt="Abstract glowing neural mesh representing an AI agent handling complex logic"
      metrics={[
        { k: "Handling time", v: "−42%", note: "avg ops reduction" },
        { k: "SLA compliance", v: "99.9%", note: "first response" },
        { k: "Pipeline velocity", v: "8.4×", note: "faster lead qualification" },
        { k: "Error rate", v: "<0.1%", note: "vs human data entry" },
      ]}
      capabilities={[
        { code: "01", title: "Lead Qualification Agents", body: "Agents that reply to inbound leads in 60 seconds, ask qualifying questions, and book meetings directly onto your sales team's calendar." },
        { code: "02", title: "Support Triage", body: "Read incoming tickets, fetch customer context from Stripe/CRM, resolve Tier 1 instantly, and draft replies for Tier 2." },
        { code: "03", title: "Data Extraction & Routing", body: "Extract structured JSON from unstructured emails, PDFs, and invoices. Route the data into your ERP without human copy-pasting." },
        { code: "04", title: "Research Workflows", body: "Scrape, summarize, and synthesize. Give your analysts an agent that does 8 hours of web research in 4 minutes." },
        { code: "05", title: "Internal Copilots", body: "A single conversational interface connected to all your company's internal wikis, databases, and policies." },
        { code: "06", title: "Voice Agents", body: "Sub-500ms latency voice agents that can handle inbound customer service calls or conduct outbound surveys." },
      ]}
      process={[
        { code: "P/01", title: "Audit", body: "We map your most expensive manual workflows and calculate the exact ROI of automating them." },
        { code: "P/02", title: "Design", body: "Architect the agent's logic, guardrails, and data access. We don't write code until the safety boundaries are approved." },
        { code: "P/03", title: "Deploy", body: "Shadow mode first. The agent drafts actions for human approval until it hits a 99% success rate." },
        { code: "P/04", title: "Automate", body: "Cut over to full autonomy. We monitor performance, latency, and cost-per-action." },
      ]}
      deliverables={[
        { title: "A working, integrated agent", body: "Connected to your actual tools (Salesforce, Zendesk, Slack) — not a toy demo." },
        { title: "Full observability dashboard", body: "You see every decision the agent makes, why it made it, and how much it cost." },
        { title: "Guardrails & Evals", body: "Deterministic checks that prevent the agent from hallucinating, leaking data, or taking unauthorized actions." },
        { title: "Ownership", body: "You own the IP, the prompts, and the integration layer. No vendor lock-in." },
      ]}
      workflows={[
        {
          trigger: "A high-intent lead fills out the contact form at 11 PM on a Friday.",
          agent: "Replies instantly, verifies budget, and books a call for Monday morning.",
          outcome: "Competitors reply on Monday. You secured the meeting before they even saw the email.",
          lift: "8.4× pipeline velocity",
        },
        {
          trigger: "Customer emails support asking for a refund.",
          agent: "Checks Stripe for eligibility, issues the refund, and replies with confirmation — entirely autonomously.",
          outcome: "Zero human touches required for a standard policy execution. Support team focuses on complex retention cases.",
          lift: "−42% handling time",
        },
        {
          trigger: "Vendor emails a 14-page PDF invoice with a non-standard layout.",
          agent: "Extracts line items, matches them to the PO in NetSuite, and flags for payment.",
          outcome: "Accounts payable clerk saves 20 minutes of data entry and prevents a transcription error.",
          lift: "<0.1% error rate",
        },
        {
          trigger: "Sales rep needs a briefing doc on a prospect.",
          agent: "Scrapes the prospect's website, recent news, and LinkedIn, synthesizing a 1-page brief in Slack.",
          outcome: "Rep enters the call fully prepared without spending 45 minutes doing manual research.",
          lift: "+22% close rate",
        },
      ]}
      faqs={[
        { q: "What if the agent makes a mistake?", a: "We design agents with deterministic guardrails. If an action is high-risk (like sending an email or deleting data), the agent is forced to ask for human approval." },
        { q: "Do you build the models?", a: "No. We use frontier models (GPT-4, Claude 3) or open-source models (Llama 3) depending on the task. We build the architecture, tools, and guardrails around the models." },
        { q: "Is our data secure?", a: "Yes. We enforce strict data access controls. We only use enterprise API endpoints that guarantee zero data retention for training." },
      ]}
      prev={{ to: "/services/cloud-data", label: "Cloud, Data & Integration" }}
      next={{ to: "/services/product-engineering", label: "Product Engineering" }}
    />
  );
}
