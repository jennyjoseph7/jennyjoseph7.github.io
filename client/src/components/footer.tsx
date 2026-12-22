import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-border bg-transparent py-6 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 text-center sm:text-left">
            <span className="text-sm font-medium text-foreground">
              © {new Date().getFullYear()} Jenny Joseph K
            </span>
            <span className="hidden sm:inline text-muted-foreground">—</span>
            <span className="text-xs text-muted-foreground">
              AI/ML Engineer &amp; Full Stack Developer
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-[background-color,color] text-xs font-semibold cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
