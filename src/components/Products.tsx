import { ArrowUpRight, Workflow, BarChart3, Anchor } from "lucide-react";
import { RippleCard } from "./Ripple";
import Reveal, { SectionHeading } from "./Reveal";

const PRODUCTS = [
  { icon: Workflow, name: "Saachi Flow", tag: "Workflow automation", body: "Connect your tools and automate approvals, hand-offs and notifications without code." },
  { icon: BarChart3, name: "Saachi Insight", tag: "Analytics", body: "Live dashboards that bring finance, ops and sales data into one clear view." },
  { icon: Anchor, name: "Saachi Harbor", tag: "Client portal", body: "A secure, branded portal for sharing documents, invoices and project updates." },
];

export default function Products() {
  return (
    <section id="products" data-stream className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Products"
          title="Ready-made tools, tuned for your team"
          body="Products we build and maintain, so you can start fast and customise as you grow."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <RippleCard className="h-full !p-8">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-foam px-3 py-1 text-xs font-semibold text-lake">{p.tag}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">{p.name}</h3>
                <p className="mt-2 leading-relaxed text-navy/65">{p.body}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-lake">
                  Learn more <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </RippleCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
