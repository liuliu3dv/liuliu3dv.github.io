import { ArrowUpRight } from "lucide-react";
import { Language } from "../types";

type PostMetadata = {
  date: string;
  en: { title: string; summary: string };
  zh: { title: string; summary: string };
  cover?: { image: string };
};

const posts = import.meta.glob<PostMetadata>("../../../blog/posts/*/meta.json", {
  eager: true,
  import: "default",
});

const talks = [
  {
    kind: "talk" as const,
    date: "2026-10-20",
    href: "/talks/2026-10-20-hkust/",
    title: "Advancing World Action Models: From Scalable Experience to Robust and Efficient Robot Control",
    venue: { en: "HKUST", zh: "香港科技大学" },
    cover: "/talks/2026-10-20-hkust/cover.jpg",
  },
];

export function TalksAndBlogSection({ language }: { language: Language }) {
  const zh = language === "zh";
  const blogUrl = zh ? "/blog/zh/" : "/blog/";
  const dateFormat = new Intl.DateTimeFormat(zh ? "zh-CN" : "en-US", { dateStyle: "long", timeZone: "UTC" });
  const blogEntries = Object.entries(posts).map(([path, post]) => ({
    kind: "blog" as const,
    href: `${blogUrl}${path.split("/").at(-2)}/`,
    date: post.date,
    cover: post.cover?.image,
    ...post[language],
  }));
  const entries = [...talks, ...blogEntries].sort((a, b) => b.date.localeCompare(a.date) || a.href.localeCompare(b.href));

  return (
    <section id="talks" className="scroll-mt-8 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b pb-3">
        <h2 className="text-2xl font-bold">{zh ? "技术分享与博客" : "Technical talks & blog"}</h2>
        <a href={blogUrl} className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
          {zh ? "查看全部博客" : "View all posts"}<ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <article key={entry.href} className="home-entry">
            {entry.cover && (
              <a href={entry.href} className="home-entry-media" aria-label={entry.title}>
                <img src={entry.cover} alt="" width="960" height="540" loading="lazy" className="block h-full w-full object-cover" />
              </a>
            )}
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-muted-foreground">
                <span className="font-medium">{entry.kind === "talk" ? (zh ? "技术分享" : "Technical talk") : (zh ? "博客" : "Blog")}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={entry.date}>{dateFormat.format(new Date(entry.date))}</time>
                {entry.kind === "talk" && <><span aria-hidden="true">·</span><span>{entry.venue[language]}</span></>}
              </div>
              <h3 className="text-lg font-medium leading-tight"><a href={entry.href} className="hover:text-primary">{entry.title}</a></h3>
              {entry.kind === "blog" ? (
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
              ) : (
                <a href={entry.href} className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                  {zh ? "阅读幻灯片" : "View slides"}<ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
