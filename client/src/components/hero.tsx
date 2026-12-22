import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (id: string) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-[78vh] flex items-center justify-center relative pt-28 pb-20"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-medium text-muted-foreground mb-4">
            Jenny Joseph K — AI/ML Engineer & Full Stack Developer at DaveAI
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight mb-6 leading-[1.1]">
            I build AI systems that automate real work.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-9">
            Architecting multi-agent workflows, multilingual NLP pipelines, WhatsApp Business API automation, and production operations platforms used daily across 50+ automotive dealer networks.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button
              onClick={() => scrollToSection("#work")}
              className="w-full sm:w-auto bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 px-6 h-11 rounded-xl font-semibold transition-[background-color,border-color,color] duration-150 flex items-center justify-center gap-2 cursor-pointer text-sm shadow-sm"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              className="w-full sm:w-auto px-5 h-11 rounded-xl font-medium transition-[background-color,border-color,color] duration-150 border-border bg-card hover:bg-muted text-sm text-foreground shadow-sm"
              asChild
            >
              <a
                href="/resume.pdf"
                download="Jenny_Joseph_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-4 w-4 text-muted-foreground" />
                Resume (PDF)
              </a>
            </Button>

            <div className="flex gap-2">
              <Button
                variant="outline"
                asChild
                className="px-3.5 h-11 rounded-xl border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground shadow-sm transition-[background-color,border-color,color] duration-150"
              >
                <a
                  href="https://github.com/jennyjoseph7"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Button>

              <Button
                variant="outline"
                asChild
                className="px-3.5 h-11 rounded-xl border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground shadow-sm transition-[background-color,border-color,color] duration-150"
              >
                <a
                  href="https://www.linkedin.com/in/jenny-joseph-k-b6a50a230"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
