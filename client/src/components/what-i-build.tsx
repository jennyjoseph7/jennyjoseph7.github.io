import { Bot, Workflow, Layers, LineChart, CheckCircle2 } from "lucide-react";

export function WhatIBuild() {
  const pillars = [
    {
      icon: Bot,
      title: "AI Automation",
      badge: "LLM Pipelines",
      description:
        "Automating complex business workflows with hardened LLM prompts, structured outputs, and parallelized multilingual localization.",
      highlights: [
        "JSON schema prompt enforcement",
        "Parallel 10+ script localization",
        "Retry-verified output accuracy",
      ],
    },
    {
      icon: Workflow,
      title: "Agentic Workflows",
      badge: "Decision Logic",
      description:
        "Building multi-step automation pipelines that validate leads, enforce channel rules, and orchestrate actions across APIs.",
      highlights: [
        "Pre-/Post-Sales campaign generator",
        "Seed baseline & WABA automation",
        "Concurrent disposition validation",
      ],
    },
    {
      icon: Layers,
      title: "Full Stack Systems",
      badge: "Web Applications",
      description:
        "Designing responsive Next.js/React applications, scaled async worker queues, hardened API proxies, and database schemas.",
      highlights: [
        "Next.js App Router & TypeScript",
        "Unlimited-batch DMS formatter & ETL",
        "Multi-tenant RBAC & proxy routing",
      ],
    },
    {
      icon: LineChart,
      title: "Data & Operations",
      badge: "BI & Reporting",
      description:
        "Transforming call transcripts, billing feeds, and dealership sheets into automated reports and operational dashboards.",
      highlights: [
        "10x faster lead sync (45–50m ➔ 4–5m)",
        "Billing PPTX & 4-sheet client reports",
        "CI/CD launch tracking & KPI exports",
      ],
    },
  ];

  return (
    <section id="what-i-build" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3">
              What I Build
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Connecting modern AI capabilities with full stack engineering to build reliable, high-throughput systems.
            </p>
          </div>

          {/* 4 Professional Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon;

              return (
                <div
                  key={index}
                  className="bg-card p-6 rounded-2xl border border-border hover:border-foreground/20 transition-colors duration-200 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    {/* Top Icon & Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-primary">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-muted text-muted-foreground border border-border">
                        {pillar.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-foreground mb-2 tracking-tight">
                      {pillar.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 pt-4 border-t border-border">
                    {pillar.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-foreground/85">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
