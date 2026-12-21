import { Fragment } from "react";
import { Language, NewsItem } from "../types";

interface NewsSectionProps {
  news: NewsItem[];
  language: Language;
  projectLinks: ReadonlyMap<string, string>;
}

export function NewsSection({ news, language, projectLinks }: NewsSectionProps) {
  if (!news || news.length === 0) return null;
  const zh = language === "zh";

  return (
    <section id="news" className="scroll-mt-6 space-y-4">
      <h2 className="text-2xl font-bold border-b pb-2">
        {language === "zh" ? "动态" : "News"}
      </h2>
      <div className="space-y-3">
        {news.map((item, idx) => (
          <div key={idx} className="flex gap-4 text-sm leading-relaxed">
            <span className="font-mono text-muted-foreground whitespace-nowrap">
              {item.date}
            </span>
            <span>
              {item.projects?.map((name, i, projects) => (
                <Fragment key={name}>
                  {i > 0 && (zh ? "、" : i < projects.length - 1 ? ", " : projects.length > 2 ? ", and " : " and ")}
                  <a href={projectLinks.get(name)} className="font-medium text-primary hover:underline">{name}</a>
                </Fragment>
              ))}
              {item.projects?.length ? " " : null}
              {zh ? item.content_zh || item.content : item.content}
              {item.link && (
                <a href={item.link} className="ml-2 text-primary hover:underline">
                  [{language === "zh" ? item.link_label_zh || item.link_label || "幻灯片" : item.link_label || "Slides"}]
                </a>
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
