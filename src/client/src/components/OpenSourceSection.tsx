import { ExternalLink, Github, Globe } from "lucide-react";
import { Language, OpenSourceLink } from "../types";
import { Badge } from "./ui/badge";
import { MediaPreview } from "./MediaPreview";

interface OpenSourceSectionProps {
  items: OpenSourceLink[];
  language: Language;
}

export function OpenSourceSection({ items, language }: OpenSourceSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section id="open-source" className="scroll-mt-6 space-y-6">
      <h2 className="text-2xl font-bold border-b pb-2">
        {language === "zh" ? "开源工作及技术报告" : "Open-source work & technical reports"}
      </h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <article
            key={idx}
            className="flex flex-col overflow-hidden rounded-lg border bg-card shadow-sm transition-colors hover:border-primary/40"
          >
            {item.image ? (
              <a href={item.url || item.links?.[0]?.url} target="_blank" rel="noreferrer">
                <MediaPreview
                  src={item.image}
                  poster={item.poster}
                  alt={item.title}
                  className="relative aspect-video w-full bg-black [&>*]:absolute [&>*]:inset-0"
                  fit="contain"
                />
              </a>
            ) : (
              <div className="aspect-video w-full bg-muted" />
            )}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-tight">{item.title}</h3>
                  {(item.url || item.links?.[0]?.url) && (
                    <a
                      href={item.url || item.links?.[0]?.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground transition-colors hover:text-primary"
                      aria-label={`Open ${item.title}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                {item.description && (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {language === "zh" ? item.description_zh || item.description : item.description}
                  </p>
                )}
              </div>

              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {item.links && item.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-xs">
                  {item.links.map((link) => {
                    const Icon = /code|github/i.test(link.label) ? Github : Globe;
                    return (
                      <a
                        key={link.label + link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {language === "zh"
                          ? ({ Project: "项目主页", Paper: "论文", Code: "代码", Report: "技术报告", "Report Preview": "报告预览", Models: "模型权重" } as Record<string, string>)[link.label] || link.label
                          : link.label}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
