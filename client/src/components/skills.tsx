import { useState } from "react";
import { Cpu } from "lucide-react";

export function Skills() {
  const [activeDomain, setActiveDomain] = useState<string>("all");

  const domains = [
    { id: "all", label: "All tech" },
    { id: "ai", label: "AI & Agents" },
    { id: "fullstack", label: "Full stack" },
    { id: "backend", label: "Data & backend" },
    { id: "devops", label: "DevOps & tools" },
    { id: "integrations", label: "Integrations" },
  ];

  const skillMatrix = [
    // AI & Agents
    { name: "LLM Orchestration", category: "ai", role: "Multi-model reasoning & extraction" },
    { name: "AI Agent Workflows", category: "ai", role: "Multi-step task automation" },
    { name: "Prompt Engineering & Eval", category: "ai", role: "Guardrails & regression harnesses" },
    { name: "Structured Outputs", category: "ai", role: "JSON Schema enforcement" },
    { name: "Multilingual NLP", category: "ai", role: "Localized translation pipelines" },
    { name: "Intent Classification", category: "ai", role: "25+ disposition taxonomy" },
    { name: "Sentiment & Transcript Analysis", category: "ai", role: "Unstructured call intelligence" },
    
    // Full Stack
    { name: "Python", category: "fullstack", role: "Core Systems & AI Pipelines" },
    { name: "TypeScript", category: "fullstack", role: "Type-Safe Full Stack Applications" },
    { name: "Next.js (App Router)", category: "fullstack", role: "Production Web Applications" },
    { name: "React 18", category: "fullstack", role: "Reactive UI Systems & Custom Hooks" },
    { name: "Tailwind CSS", category: "fullstack", role: "Precision Design Systems" },
    { name: "Node.js & Express", category: "fullstack", role: "RESTful Backend Web Services" },
    { name: "Flask", category: "fullstack", role: "Python Microservices & APIs" },

    // Data & Backend
    { name: "PostgreSQL", category: "backend", role: "Relational Data Modeling" },
    { name: "Dealership DMS ETL", category: "backend", role: "Custom Schema Normalization" },
    { name: "CSV / XLSX Data Pipelines", category: "backend", role: "Batch parsing & multilingual exports" },
    { name: "JSZip & ArrayBuffers", category: "backend", role: "Client-Side Binary & Audio Packaging" },
    { name: "MySQL", category: "backend", role: "E-Commerce & Auth Persistence" },
    { name: "Drizzle ORM", category: "backend", role: "Type-Safe Schema Migrations" },
    { name: "Async Task Queues", category: "backend", role: "Background Transcript Ingestion" },
    { name: "SQLite", category: "backend", role: "Embedded Local Databases" },

    // DevOps & Tools
    { name: "Git & GitHub", category: "devops", role: "Version Control & Collaboration" },
    { name: "Linux (Ubuntu/Debian)", category: "devops", role: "Production Server Environments" },
    { name: "GitHub Actions (CI/CD)", category: "devops", role: "Automated Build & Deployment" },
    { name: "Vite", category: "devops", role: "Fast Module Bundling" },

    // Integrations
    { name: "Meta WhatsApp WABA API", category: "integrations", role: "Multi-Channel Communication" },
    { name: "LeadSquared CRM API", category: "integrations", role: "Lead Progression Webhooks" },
    { name: "CRM Sync Workers", category: "integrations", role: "Google Docs & CRM connectors" },
    { name: "REST API Route Proxies", category: "integrations", role: "Multi-Tenant Request Isolation" },
    { name: "Cookie-Based RBAC", category: "integrations", role: "Multi-Account Session Switching" },
  ];

  const filteredSkills = activeDomain === "all"
    ? skillMatrix
    : skillMatrix.filter((s) => s.category === activeDomain);

  return (
    <section id="skills" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Clean Section Header without extra eyebrow badge */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3">
              Skills & Technical Matrix
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Technologies actively used in production systems, prompt pipelines, and full-stack software.
            </p>

            {/* Domain Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {domains.map((dom) => (
                <button
                  key={dom.id}
                  onClick={() => setActiveDomain(dom.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-[background-color,border-color,color] cursor-pointer ${
                    activeDomain === dom.id
                      ? "bg-foreground text-background border border-foreground font-semibold shadow-xs"
                      : "border border-border text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {dom.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clean High-End Matrix Box */}
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-5 border-b border-border mb-6">
              <span className="text-xs text-foreground font-semibold">
                {domains.find((d) => d.id === activeDomain)?.label ?? "All tech"}
              </span>
              <span className="text-xs text-muted-foreground">
                {filteredSkills.length} technologies indexed
              </span>
            </div>

            {/* High-Density Tech Chips */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {filteredSkills.map((skill, index) => (
                <div
                  key={index}
                  className="tech-chip text-xs sm:text-sm py-2 px-3.5 font-medium cursor-default"
                >
                  {skill.name}
                </div>
              ))}
            </div>

            {/* Architectural Role Breakdown */}
            <div className="pt-6 border-t border-border">
              <h4 className="text-xs font-semibold text-muted-foreground mb-3.5">
                Production system usage
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredSkills.slice(0, 6).map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-muted/40 flex flex-col gap-1 text-xs"
                  >
                    <span className="text-foreground font-semibold">{skill.name}</span>
                    <span className="text-muted-foreground text-[11px] leading-snug">
                      {skill.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
