import { useState } from "react";
import { Calendar, MapPin, Sparkles, Bot, Layers, MessageSquare, LineChart, ShieldCheck, CheckCircle2, Zap } from "lucide-react";

export function Experience() {
  const [activeDaveTab, setActiveDaveTab] = useState(0);

  const daveSystems = [
    {
      id: "campaign-wizard",
      title: "Campaign Generator & Fast Trigger",
      tabLabel: "Campaign Engine",
      icon: Sparkles,
      metricBadge: "Pre-Sales & Post-Sales — CSV Triggers",
      problem: "Setting up automotive campaigns manually across Pre-Sales and Post-Sales took days and led to broken fields, overwritten dealership IDs, and malformed CSV lead uploads.",
      architecture: [
        "Seed-based objective builder with master-seed restoration, cascading deletions, runtime field sync, single-field AI refinement, and client-recommendation prompt drafting.",
        "Dynamic OEM, brand, model, and year specs (including mileage and service-due attributes) plus a live voice test-call button inside the generator.",
        "Hardened CSV lead trigger (fast_trigger) preserving raw date strings, prioritizing name/phone mapping, protecting dealership_id from extraRaw overrides, and dropping empty/NBSP columns.",
      ],
      built: "Built the Pre-/Post-Sales campaign generator with seed-based prompting, OEM/model attributes, voice test calls, and hardened CSV lead triggers.",
      impact: "Cut campaign setup from days to minutes while preventing common CSV upload and dealership-scoping bugs.",
      tech: ["Next.js", "TypeScript", "React", "Python", "PostgreSQL", "Tailwind CSS"],
    },
    {
      id: "multilingual-ai",
      title: "Parallel Multi-Language Translation",
      tabLabel: "Multilingual AI",
      icon: Bot,
      metricBadge: "10+ Indian Scripts — Batched Polling",
      problem: "Translating campaigns across regional Indian languages was slow, sent too many polling requests (causing CORS floods), translated empty fields unnecessarily, and broke regional characters in CSV exports.",
      architecture: [
        "Parallelized multi-language translation pipeline using target-script prompts while skipping empty objective fields.",
        "Batched translation status polling to eliminate CORS request floods, with retry error banners and scoped Indic fonts.",
        "Paginated language-variant deletion, doc_data language sync, active-language defaults, and internationalized CSV transcript exports.",
      ],
      built: "Parallelized multi-language campaign translation with batched status polling, paginated variant cleanup, and regional-language CSV export support.",
      impact: "Faster translation across 10+ Indian scripts without polling floods or garbled regional characters in exported sheets.",
      tech: ["Python", "Next.js", "TypeScript", "Multilingual NLP", "Async Workers", "PostgreSQL"],
    },
    {
      id: "waba-automation",
      title: "WhatsApp (WABA) Template Manager",
      tabLabel: "WhatsApp Suite",
      icon: MessageSquare,
      metricBadge: "Airtel & RML — 20MB Media",
      problem: "Creating WhatsApp templates by hand caused formatting rejections, media/header conflicts, accidental edits without limits, and exposed template pages to dealerships without WhatsApp credentials.",
      architecture: [
        "Manual and auto-generated template builders supporting 20MB media headers, CTA/quick-reply validation, mixed button types, and uncropped live phone preview.",
        "Credential-gated access (only dealerships with whatsapp_chat credentials), dealership channel sync, and bulk submission for Airtel and RML.",
        "Template edit limits and cooldowns, JSONB timestamp persistence sorted by recent activity, substring search, and delete-task wiring.",
      ],
      built: "Built credential-gated WhatsApp template management with 20MB media headers, validation rules, live preview, edit cooldowns, and activity sorting.",
      impact: "Fewer Meta formatting rejections, safer template editing with cooldowns, and smoother multi-provider submission.",
      tech: ["React", "TypeScript", "Meta WABA API", "PostgreSQL JSONB", "Python Flask"],
    },
    {
      id: "syncer-suite",
      title: "AutoNgage Syncer — Lead Operations Hub v3.0",
      tabLabel: "AutoNgage Syncer",
      icon: Layers,
      metricBadge: "6 Live Tools — 45–50m ➔ 4–5m",
      problem: "AutoEngage exported separate lead and session files, forcing BAs to manually verify transcripts, fix dispositions, reformat dealer sheets, and build client/billing reports (45–50 mins per 200 leads).",
      architecture: [
        "Pre-Sales & Post-Sales Sync: Concurrent AI validation batches with monotonic progress, inline counts, 2-retry summary verification, multilingual decoding, aligned dates/dedupe, and per-row ordinal call-attempt tracking.",
        "Unlimited-Batch Formatter: Removed the 500-row cap with auto-detect mode, multi-sheet/insurance/due-date splitting, phone normalization, and dealer templates (Anant Cars, Zedex, Amrit Honda, Sky Automobiles).",
        "Credit Report, Keerthi Report & Vehicle Launches: Direct billing API credit decks (editorial PPTX + raw debits), 4-sheet client report with WhatsApp summary copy, and a GitHub Actions-refreshed vehicle launches scraper.",
      ],
      built: "Built the 6-tool Lead Operations Hub v3.0 (Mastersheetupdater) covering Pre-/Post-Sales Sync, Formatter, Credit Report, Keerthi Report, and Vehicle Launches.",
      impact: "Cut lead processing from 45–50 mins to 4–5 mins per 200 leads (10x speedup), improved disposition accuracy with retry verification and a test suite, and supports 50+ dealer networks.",
      tech: ["Next.js", "TypeScript", "LLM Batch Engine", "XLSX", "PPTX", "GitHub Actions"],
    },
    {
      id: "call-analytics",
      title: "Transcript Analysis & Dealership KPIs",
      tabLabel: "Call Analytics",
      icon: LineChart,
      metricBadge: "Lead Dedupe — Filter-Persistent KPIs",
      problem: "Dealership KPI pages lost selected filters during navigation, lacked a Web Chat channel filter, and exported session CSVs without full conversation history or clear deduplicated leads.",
      architecture: [
        "Multilingual transcript decoding, generic hot/warm lead capture, and smart deduplication with person name display.",
        "Preserved sales stage and channel filters across dealership summary KPI navigation, and added the Web Chat channel filter.",
        "Added conversation History columns and regional-script support to dealership summary CSV exports.",
      ],
      built: "Added transcript decoding, lead deduplication, Web Chat & filter-preserving KPI navigation, and full-history regional CSV exports.",
      impact: "Cleaner follow-up lead lists and accurate, shareable KPI exports for dealership teams without losing filter context.",
      tech: ["Next.js", "TypeScript", "Python", "CSV / XLSX", "REST APIs"],
    },
    {
      id: "rbac-context",
      title: "Role-Based Auth, API Proxies & Workers",
      tabLabel: "Auth & Backend",
      icon: ShieldCheck,
      metricBadge: "4 Core / 2 Agent Threads — CRM Sync",
      problem: "The campaign generator needed proper data_admin gating, Next.js proxies hit Origin and redirect-loop issues, and queued status webhooks / request hooks slowed down backend responses.",
      architecture: [
        "Enforced data_admin and human_agent login gating, plus Next.js /backend-api and /syncer-api proxy routes forwarding Origin headers with redirect-loop fixes and throttled session checks.",
        "Moved prewarm_narrative_cache to the core worker (removing the after_request hook), optimized get_session_data SQL, handled post_contact_status webhooks directly as a function, and scaled threads (core: 4, agent: 2).",
        "Fixed and optimized crm_worker.py and the Google Docs CRM connector in the crm_integration repo.",
      ],
      built: "Hardened role-based auth and Next.js API proxies, optimized backend SQL/webhooks/worker threads, and improved Google Docs CRM sync workers.",
      impact: "Stopped dev proxy redirect loops and excessive session checks, improved backend worker throughput, and stabilized CRM syncing.",
      tech: ["Next.js Proxies", "Python", "SQL", "Async Workers", "Google Docs CRM"],
    },
  ];

  const currentSystem = daveSystems[activeDaveTab];
  const IconComponent = currentSystem.icon;

  return (
    <section id="experience" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Clean Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3">
              Professional Experience
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
              Real engineering contributions, systems built, and operational impact in production environments.
            </p>
          </div>

          {/* Primary Experience: DaveAI */}
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 mb-8 shadow-sm">
            {/* DaveAI Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center font-bold text-foreground text-base shrink-0">
                  D
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-foreground tracking-tight">
                      DaveAI
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-medium">
                      Active role
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                    AI/ML Engineer &amp; Full Stack Developer
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end text-xs text-muted-foreground gap-1 self-start sm:self-auto">
                <span className="flex items-center gap-1.5 text-foreground/85">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  Feb 2026 – Present
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  Bengaluru, Karnataka, India
                </span>
              </div>
            </div>

            {/* Sub-System Tabs */}
            <div className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-muted-foreground font-semibold">
                  Core engineering modules built
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {activeDaveTab + 1} of {daveSystems.length}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
                {daveSystems.map((sys, idx) => (
                  <button
                    key={sys.id}
                    onClick={() => setActiveDaveTab(idx)}
                    className={`px-2.5 py-2 rounded-xl text-[11px] font-medium transition-[background-color,border-color,color] cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      activeDaveTab === idx
                        ? "bg-foreground text-background border border-foreground shadow-xs"
                        : "bg-muted/40 border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                    }`}
                  >
                    <span className="opacity-60">0{idx + 1}.</span>
                    <span className="truncate">{sys.tabLabel}</span>
                  </button>
                ))}
              </div>

              {/* Active System Breakdown */}
              <div className="border-t border-border pt-6 space-y-5">
                {/* Header with Title & Metric Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center text-primary shrink-0">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <h4 className="text-base font-bold text-foreground">
                      {currentSystem.title}
                    </h4>
                  </div>
                  <span className="self-start sm:self-auto text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted text-muted-foreground border border-border">
                    {currentSystem.metricBadge}
                  </span>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  {/* Problem */}
                  <div className="flex items-start gap-3">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border shrink-0 mt-0.5">
                      Problem
                    </span>
                    <p className="text-muted-foreground leading-relaxed">
                      {currentSystem.problem}
                    </p>
                  </div>

                  {/* Architecture & Implementation Highlights */}
                  <div className="flex items-start gap-3">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 shrink-0 mt-0.5">
                      Architecture
                    </span>
                    <div className="space-y-1.5 flex-1">
                      {currentSystem.architecture.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-foreground/90">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="flex items-start gap-3">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-muted text-foreground border border-border shrink-0 mt-0.5">
                      Impact
                    </span>
                    <p className="text-foreground leading-relaxed font-medium">
                      {currentSystem.impact}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-border flex flex-wrap items-center gap-1.5">
                  {currentSystem.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-chip text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Experience: MSsquare Technologies */}
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 hover:border-foreground/20 transition-colors shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-muted border border-border flex items-center justify-center font-bold text-foreground text-base shrink-0">
                  M
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-foreground tracking-tight">
                      MSsquare Technologies
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border text-[11px]">
                      Completed
                    </span>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Business Growth Analyst
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end text-xs text-muted-foreground gap-1 self-start sm:self-auto">
                <span className="flex items-center gap-1.5 text-foreground/85">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                  Nov 2024 – Jan 2025
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  Bengaluru, India
                </span>
              </div>
            </div>

            <div className="pt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-muted text-foreground/80 border border-border shrink-0 mt-0.5">
                  Problem
                </span>
                <p className="text-muted-foreground">
                  Disjointed tracking of lead conversion progression and sales funnel operational visibility.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 shrink-0 mt-0.5">
                  Built
                </span>
                <p className="text-foreground/90 font-medium">
                  Structured data reporting workflows and operational dashboards to track conversion stages and eliminate process bottlenecks.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-muted text-foreground border border-border shrink-0 mt-0.5">
                  Impact
                </span>
                <p className="text-foreground/85">
                  Delivered actionable funnel visibility for business growth and operational decision-making.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
