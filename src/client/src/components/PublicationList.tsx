import { FileText, Github, Globe } from "lucide-react";
import { publicationId } from "@/lib/publications";
import { Language, Paper } from "../types";
import { Badge } from "./ui/badge";
import { MediaPreview } from "./MediaPreview";

interface PublicationListProps {
  papers: Paper[];
  language: Language;
  title?: string;
  description?: string;
  featured?: boolean;
}

export function PublicationList({ papers, language, title, description, featured = false }: PublicationListProps) {
  if (!papers || papers.length === 0) return null;

  const roleLabels = {
    project_lead: "Project Lead",
    corresponding_author: "Corresponding Author",
  };

  return (
    <section className={featured ? "space-y-5" : "space-y-6"}>
      <div className="border-b pb-3">
        <h2 className="text-2xl font-bold">{title || (language === "zh" ? "发表物" : "Publications")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {description || (language === "zh" ? "论文与技术报告；完整列表请参见 Google Scholar。" : "Papers and technical reports. See Google Scholar for the complete list.")}
        </p>
      </div>
      <div className={featured ? "space-y-4" : "space-y-8"}>
        {papers.map((paper) => (
          <article
            key={paper.title}
            id={publicationId(paper.title)}
            tabIndex={-1}
            aria-label={paper.title}
            className={`group scroll-mt-6 focus:outline-none focus:ring-2 focus:ring-primary/25 ${featured ? "home-entry" : "flex gap-6"}`}
          >
            {paper.thumbnail && (
              <div
                className={featured ? "home-entry-media" : "hidden sm:block w-32 h-24 bg-white rounded-sm flex-shrink-0 overflow-hidden border"}
                style={featured && paper.thumbnail_aspect_ratio ? { aspectRatio: paper.thumbnail_aspect_ratio } : undefined}
              >
                <MediaPreview
                  src={paper.thumbnail}
                  alt={paper.title}
                  className="h-full w-full"
                  fit={featured ? "cover" : "contain"}
                />
              </div>
            )}

            <div className="min-w-0 space-y-2">
              <h3 className="font-medium text-lg leading-tight group-hover:text-primary transition-colors">
                {paper.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {paper.authors.split(", ").map((author, i) => (
                  <span key={i}>
                    {author.includes("Liu Liu") ? (
                      <span className="font-semibold text-foreground">{author}</span>
                    ) : (
                      author
                    )}
                    {i < paper.authors.split(", ").length - 1 && ", "}
                  </span>
                ))}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium italic">{paper.venue} {paper.year}</span>
                {paper.roles?.map((role) => (
                  <Badge key={role} variant="outline" className="border-primary/25 bg-primary/5 text-xs font-semibold text-primary">
                    {roleLabels[role]}
                  </Badge>
                ))}
                {paper.tags && paper.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              {paper.summary && (
                <p className="text-sm leading-relaxed">
                  {language === "zh" ? paper.summary_zh || paper.summary : paper.summary}
                </p>
              )}
              <div className="flex flex-wrap gap-3 pt-1">
                {paper.paper_link && (
                  <a href={paper.paper_link} target="_blank" rel="noreferrer" 
                     className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                    <FileText className="w-3 h-3" /> {language === "zh" ? "论文" : "Paper"}
                  </a>
                )}
                {paper.code_link && (
                  <a href={paper.code_link} target="_blank" rel="noreferrer"
                     className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-3 h-3" /> {language === "zh" ? "代码" : "Code"}
                  </a>
                )}
                {paper.project_page && (
                  <a href={paper.project_page} target="_blank" rel="noreferrer"
                     className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                    <Globe className="w-3 h-3" /> {language === "zh" ? "项目主页" : "Project"}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
