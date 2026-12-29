import { Cloud, Code2, BrainCircuit, ShieldCheck, LifeBuoy, Compass } from "lucide-react";
import { RippleCard } from "./Ripple";
import Reveal, { SectionHeading } from "./Reveal";

const SERVICES = [
  { icon: Code2, title: "Custom Software", body: "Web, mobile and internal platforms built around how your business actually works." },
  { icon: Cloud, title: "Cloud & DevOps", body: "Migrations, infrastructure as code and CI/CD pipelines that keep releases calm." },
  { icon: BrainCircuit, title: "Data & AI", body: "Pipelines, dashboards and practical AI features that turn data into decisions." },
  { icon: ShieldCheck, title: "Security & Compliance", body: "Hardening, audits and secure-by-default engineering practices." },
  { icon: LifeBuoy, title: "Managed IT Support", body: "Monitoring, maintenance and a responsive team when something needs attention." },
  { icon: Compass, title: "IT Consulting", body: "Roadmaps, architecture reviews and technology choices you can stand behind." },
];

export default function Services() {
  return (
    <section id="services" data-stream className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          title="Everything that keeps your business flowing"
          body="From the first sketch to round-the-clock support, one team carries your project end to end."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <RippleCard className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-foam to-white text-lake ring-1 ring-lake/10 transition-transform duration-500 group-hover:scale-110">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy/65">{s.body}</p>
              </RippleCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
