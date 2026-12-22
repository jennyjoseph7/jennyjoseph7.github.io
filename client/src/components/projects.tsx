import { useState } from "react";
import { 
  Sparkles, 
  MessageSquare, 
  LineChart, 
  ExternalLink, 
  Github, 
  Volume2
} from "lucide-react";

export function Projects() {
  const [activeTabWizard, setActiveTabWizard] = useState<"generator" | "waba" | "localize" | "backend">("generator");

  const [activeSyncerTab, setActiveSyncerTab] = useState<"sync" | "formatter" | "reports" | "launches">("sync");

  const dispositionTags = [
    "Wrong Person", "Not Interested", "Interested",
    "Call Back Later", "Warm Lead", "Hot Lead",
    "Service Booked", "Insurance Renewal", "Lost to Third-Party Garage",
    "Spec Query", "Price Objection", "Test Drive Scheduled"
  ];

  return (
    <section id="work" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Clean Section Header without extra eyebrow badge */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3">
              Featured Systems & Projects
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Production AI pipelines, automation wizards, and full-stack software systems.
            </p>
          </div>

          {/* Primary Top Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            {/* Left Large Showcase: AutoBot Campaign & WABA Platform */}
            <div className="lg:col-span-7 bg-card rounded-2xl border border-border p-6 sm:p-8 flex flex-col justify-between hover:border-foreground/20 transition-colors duration-200 shadow-sm">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <span className="text-xs font-semibold text-muted-foreground">
                    AutoBot Platform
                  </span>
                  <span className="text-[11px] text-primary font-semibold">
                    95% faster (3–5d ➔ 3–5m)
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  AutoBot Campaign &amp; WABA Platform
                </h3>

                {/* Highlight Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-medium">
                    4 Core Modules
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border text-xs font-medium">
                    10+ Regional Scripts
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border text-xs font-medium">
                    0 PII Violations
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                  End-to-end automotive campaign platform covering objective generation, credential-gated Meta WABA template ops, parallelized 10+ language localization, and scaled Python/SQL async workers powering multi-tenant dealership deployments.
                </p>

                {/* Segmented Tab Bar - Matches AutoNgage Syncer */}
                <div className="grid grid-cols-4 p-1 rounded-lg bg-muted/60 border border-border mb-4">
                  {[
                    { id: "generator", label: "Generator" },
                    { id: "waba", label: "WABA" },
                    { id: "localize", label: "Localize" },
                    { id: "backend", label: "Backend" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTabWizard(tab.id as any)}
                      className={`py-1.5 text-xs font-medium rounded-md transition-[background-color,color] text-center cursor-pointer ${
                        activeTabWizard === tab.id
                          ? "bg-card text-foreground shadow-xs font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Campaign Generator & Fast Trigger */}
                {activeTabWizard === "generator" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="text-foreground font-semibold">Campaign Generator &amp; Triggers</span>
                      <span className="text-primary font-semibold">Pre &amp; Post-Sales</span>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">01. Objective &amp; Seed Generator</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">campaign-generator</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Master-seed restoration, cascading deletions, single-field AI refinement, client-recommendation prompt drafting, live voice test-call preview, and consolidated save states.
                        </p>
                      </div>
                      <div className="pt-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">02. Fast Trigger &amp; OEM Specs</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">fast_trigger</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Dynamic OEM, brand, model, and year hierarchy (incl. mileage &amp; service-due attributes) with hardened CSV triggers preserving dates, column mapping, and dealership scope.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: WhatsApp WABA Template Suite */}
                {activeTabWizard === "waba" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="text-foreground font-semibold">Meta WABA Template Suite</span>
                      <span className="text-primary font-semibold">Airtel &amp; RML</span>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">03. Manual &amp; Auto Template Builder</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">20MB media</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Credential-gated access, 20MB media headers, CTA &amp; quick-reply validation, uncropped live phone preview, mixed button types, and edit limits with cooldowns.
                        </p>
                      </div>
                      <div className="pt-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">04. Template Ops &amp; Approval Sync</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">JSONB sorted</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Multi-provider bulk submission, JSONB timestamp persistence &amp; recent-activity sorting, substring search, inline action cards, and async delete-task wiring.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 3: Parallelized Localization */}
                {activeTabWizard === "localize" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="text-foreground font-semibold">Multilingual Localization Engine</span>
                      <span className="text-primary font-semibold">10+ scripts</span>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">05. Parallel Translation &amp; Polling</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">Zero CORS flood</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Concurrent translation across 10+ Indian scripts with target-script prompts, empty-field skipping, batched status polling, retry error banners, and scoped Indic typography.
                        </p>
                      </div>
                      <div className="pt-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">06. Variant Lifecycle &amp; Exports</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">History CSV</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Paginated language-variant deletion, runtime field sync, active-language defaults, and internationalized CSV transcript exports with conversation history.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 4: Backend Workers, SQL & RBAC */}
                {activeTabWizard === "backend" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="text-foreground font-semibold">Async Workers, SQL &amp; RBAC</span>
                      <span className="text-primary font-semibold">4 core / 2 agent</span>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">07. Worker Scale &amp; SQL Tuning</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">core.py / app.py</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Moved narrative cache prewarming to core worker (removing request hooks), optimized session SQL queries, handled status webhooks in-process, and scaled worker threads.
                        </p>
                      </div>
                      <div className="pt-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">08. Multi-Tenant Auth &amp; KPIs</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">Web Chat KPI</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Dual-role RBAC (data_admin &amp; human_agent), proxy redirect-loop prevention, throttled session probes, and filter-persistent KPI navigation including Web Chat.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Problem -> Built -> Impact */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border text-[11px] font-semibold shrink-0 mt-0.5">Problem</span>
                    <p className="text-muted-foreground leading-relaxed">
                      Manual campaign setup and template authoring took 3–5 days, required separate translation across 10+ languages, and suffered high Meta rejection rates and webhook/polling bottlenecks.
                    </p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[11px] font-semibold shrink-0 mt-0.5">Solution</span>
                    <p className="text-muted-foreground leading-relaxed">
                      Full-stack platform spanning Campaign Generator, Fast Trigger, credential-gated Meta WABA template ops (20MB media &amp; cooldowns), parallelized 10+ script localization with batched polling, optimized SQL/webhooks, and scaled async worker pipelines.
                    </p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-muted text-foreground border border-border text-[11px] font-semibold shrink-0 mt-0.5">Impact</span>
                    <p className="text-foreground/90 leading-relaxed">
                      95% time reduction (3–5 days to 3–5 mins), zero PII violations, eliminated CORS polling floods, and boosted backend webhook &amp; worker throughput across dealership deployments.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-5 border-t border-border mt-5">
                {["Next.js", "TypeScript", "Python", "Multilingual NLP", "Meta WABA API", "PostgreSQL"].map((t, idx) => (
                  <span key={idx} className="tech-chip text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Showcase: AutoNgage Syncer Data & Intelligence Suite */}
            <div className="lg:col-span-5 bg-card rounded-2xl border border-border p-6 sm:p-8 flex flex-col justify-between hover:border-foreground/20 transition-colors duration-200 shadow-sm">
              <div>
                {/* Clean Header Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-border mb-4">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Lead Operations Hub v3.0
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  AutoNgage Syncer
                </h3>

                {/* Highlight Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-medium">
                    6 Live Tools
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border text-xs font-medium">
                    10x Speedup (45m ➔ 4m)
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border text-xs font-medium">
                    Accuracy Verified
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                  Built-from-scratch v3.0 hub uniting 6 production tools for AutoEngage ↔ Zoho operations: Pre-Sales &amp; Post-Sales Sync, unlimited-batch Formatter, direct billing Credit Report, 4-sheet Keerthi Report, and automated Vehicle Launches tracking across 50+ dealer networks.
                </p>

                {/* Segmented Tab Bar - Full Width, No Scrollbar */}
                <div className="grid grid-cols-4 p-1 rounded-lg bg-muted/60 border border-border mb-4">
                  {[
                    { id: "sync", label: "Sync" },
                    { id: "formatter", label: "Formatter" },
                    { id: "reports", label: "Reports" },
                    { id: "launches", label: "Launches" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveSyncerTab(tab.id as any)}
                      className={`py-1.5 text-xs font-medium rounded-md transition-[background-color,color] text-center cursor-pointer ${
                        activeSyncerTab === tab.id
                          ? "bg-card text-foreground shadow-xs font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab 1: Pre-Sales & Post-Sales Sync */}
                {activeSyncerTab === "sync" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="flex items-center gap-1.5 text-foreground font-semibold">
                        <Volume2 className="h-3.5 w-3.5 text-primary" />
                        Pre-Sales &amp; Post-Sales Sync
                      </span>
                      <span className="text-primary font-semibold">2-retry verified</span>
                    </div>

                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">01. Pre-Sales Sync</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">disposition-sync-v2</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Concurrent AI validation batches with monotonic progress, inline accuracy counts, 2-retry transcript summary verification, and multilingual decoding.
                        </p>
                      </div>
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-foreground">02. Post-Sales Sync</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">post-sales-sync</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Aligned call dates, model lookup &amp; smart deduplication with Pre-Sales, plus per-row ordinal call-attempt tracking and date diagnostics.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                      {dispositionTags.slice(0, 5).map((tag, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-card text-foreground/80 border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 2: Unlimited-Batch Formatter */}
                {activeSyncerTab === "formatter" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2 border-b border-border">
                      <span className="text-foreground font-semibold">03. Formatter (Client → AutoEngage)</span>
                      <span className="text-primary font-semibold">No 500 cap</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-foreground">
                        <span className="font-semibold">Auto-Detect Mode &amp; Multi-Sheet Split</span>
                        <span className="text-primary text-[10px] font-semibold">Live</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Removes the 500-row batch limit with custom dealer templates (Anant Cars, Zedex, Amrit Honda, Sky Automobiles), insurance set splitting, due-date calendars, branch naming, and phone normalization.
                      </p>
                    </div>
                  </div>
                )}

                {/* Tab 3: Credit Report & Keerthi Report */}
                {activeSyncerTab === "reports" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2.5 border-b border-border">
                      <span className="text-foreground font-semibold">Executive &amp; Billing Reports</span>
                      <span className="text-primary font-semibold">Direct API</span>
                    </div>
                    <div className="divide-y divide-border">
                      <div className="py-2.5">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-bold text-foreground">04. Credit Report</span>
                          <span className="text-[10px] text-muted-foreground">PPTX + raw debits</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Direct billing API integration generating dealership credit usage decks with editorial PPTX layouts and raw debit exports.
                        </p>
                      </div>
                      <div className="pt-2.5">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-bold text-foreground">05. Keerthi Report</span>
                          <span className="text-[10px] text-muted-foreground">4-sheet + WA copy</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Custom 4-sheet client report with date filtering, automated executive summaries, and 1-click WhatsApp chat message generator.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 4: Vehicle Launches Tracker */}
                {activeSyncerTab === "launches" && (
                  <div className="bg-muted/40 p-4 rounded-xl mb-5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground pb-2 border-b border-border">
                      <span className="text-foreground font-semibold">06. Vehicle Launches Tracker</span>
                      <span className="text-primary font-semibold">CI/CD auto-refresh</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug">
                      Automated scraper tracking upcoming automotive brand launches by timeframe, refreshed continuously via scheduled GitHub Actions workflows so campaign teams always have current launch data.
                    </p>
                  </div>
                )}

                {/* Problem -> Built -> Impact */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border text-[11px] font-semibold shrink-0 mt-0.5">Problem</span>
                    <p className="text-muted-foreground leading-relaxed">
                      AutoEngage exported separate files. BAs manually reviewed transcripts, fixed dispositions, reformatted dealer sheets, and built billing/client reports by hand (45–50 mins per 200 leads).
                    </p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[11px] font-semibold shrink-0 mt-0.5">Solution</span>
                    <p className="text-muted-foreground leading-relaxed">
                      A unified 6-tool Lead Operations Hub covering Pre-/Post-Sales Sync (with 2-retry summary verification &amp; regression test suite), unlimited-batch Formatter, direct billing Credit Report (editorial PPTX), 4-sheet Keerthi Report with WhatsApp summaries, and CI/CD Vehicle Launches tracking.
                    </p>
                  </div>
                  <div className="flex gap-2 items-start">
                    <span className="px-2 py-0.5 rounded bg-muted text-foreground border border-border text-[11px] font-semibold shrink-0 mt-0.5">Impact</span>
                    <p className="text-foreground/90 leading-relaxed">
                      Cut lead processing from 45–50 mins to 4–5 mins per 200 leads (10x speedup), improved disposition accuracy via retry verification &amp; automated tests, and powers daily ops across 50+ dealer networks.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack & Live Repo Link */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-border mt-5">
                <div className="flex flex-wrap gap-1.5">
                  {["Next.js", "TypeScript", "LLM Batch Engine", "JSZip", "XLSX", "GitHub Actions"].map((t, idx) => (
                    <span key={idx} className="tech-chip text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="https://github.com/jennyjoseph7/Mastersheetupdater"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  aria-label="View Mastersheetupdater on GitHub"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repo</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* Secondary Systems Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "WhatsApp WABA Suite",
                badge: "Meta APIs",
                systemTag: "WABA-03",
                desc: "Template builder gated by WhatsApp credentials, with 20MB media headers, CTA/button checks, edit cooldowns, and activity sorting.",
                tech: ["React", "Meta APIs", "Flask"],
              },
              {
                title: "Dealership KPI & Credit BI",
                badge: "Analytics",
                systemTag: "BI-04",
                desc: "KPI pages that preserve stage and channel filters (incl. Web Chat), CSV exports with chat history, direct billing credit reports, and PPTX exports.",
                tech: ["Next.js", "REST Proxies", "PPTX"],
              },
              {
                title: "MindWell",
                badge: "AI Healthcare",
                systemTag: "HEALTH-05",
                desc: "AI mental health companion with 11-category emotion intelligence and emergency triage intervention.",
                tech: ["Python", "Flask", "React", "NLP"],
                github: "https://github.com/jennyjoseph7/MindWell",
              },
              {
                title: "Friends Cafe Website",
                badge: "Full Stack",
                systemTag: "ECOMM-06",
                desc: "Online food ordering platform with real-time menu inventory tracking, MySQL, and OTP authentication.",
                tech: ["Next.js", "TypeScript", "MySQL"],
                github: "https://github.com/jennyjoseph7/friends_cafe",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-card p-5 rounded-2xl border border-border hover:border-foreground/20 flex flex-col justify-between transition-colors duration-200 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-medium text-muted-foreground">{item.systemTag}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-1.5">{item.title}</h4>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {item.tech.map((t, tIdx) => (
                      <span key={tIdx} className="text-[11px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={`View ${item.title} on GitHub`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
