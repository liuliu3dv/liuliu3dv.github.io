import { ArrowRight } from "lucide-react";
import { Language, ResearchFocusItem } from "../types";

interface ResearchFocusSectionProps {
  items: ResearchFocusItem[];
  language: Language;
  projectLinks: ReadonlyMap<string, string>;
}

export function ResearchFocusSection({ items, language, projectLinks }: ResearchFocusSectionProps) {
  if (!items?.length) return null;

  return (
    <section id="research" className="space-y-6 scroll-mt-8">
      <div className="space-y-2 border-b pb-3">
        <h2 className="text-2xl font-bold">
          {language === "zh" ? "当前工作" : "Current work"}
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="group flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold leading-snug">
                {language === "zh" ? item.title_zh : item.title}
              </h3>
            </div>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
              {language === "zh" ? item.description_zh : item.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.projects.map((project) => {
                const href = projectLinks.get(project);
                return href ? (
                  <a
                    key={project}
                    href={href}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/15 bg-secondary px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-accent hover:underline"
                  >
                    {project}<ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span key={project} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{project}</span>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
