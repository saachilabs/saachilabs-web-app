const TECH = ["React", "Next.js", "Node.js", "Python", ".NET", "Java", "AWS", "Azure", "Google Cloud", "Kubernetes", "PostgreSQL", "Terraform", "OpenAI", "Salesforce"];

export default function TechCurrent() {
  return (
    <section className="bg-white py-10" aria-label="Technologies we work with">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy/45">Fluent across the modern stack</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="wave-drift flex w-max gap-12 whitespace-nowrap" style={{ animationDuration: "45s" }}>
          {[...TECH, ...TECH].map((t, i) => (
            <span key={i} className="text-lg font-semibold text-navy/35 transition-colors hover:text-lake">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
