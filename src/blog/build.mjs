import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = import.meta.dirname;
const out = path.resolve(root, "../client/public/blog");
const origin = "https://liuliu3dv.github.io";
const locales = ["en", "zh"];
const copy = {
  en: { name: "Liu Liu", home: "Home", pubs: "Publications", about: "About", blog: "Blog", title: "Research & Perspectives", intro: "Notes on visual intelligence, world models and learning to act in the physical world.", contents: "On this page", sources: "References", back: "All posts", primary: "Primary navigation" },
  zh: { name: "刘浏", home: "首页", pubs: "发表物", about: "个人介绍", blog: "博客", title: "研究与思考", intro: "记录关于视觉智能、世界模型与具身学习的研究思考。", contents: "本文目录", sources: "参考资料", back: "全部文章", primary: "主导航" },
};
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const url = (lang, slug = "") => "/blog/" + (lang === "zh" ? "zh/" : "") + (slug ? slug + "/" : "");
const read = (file) => readFile(path.join(root, file), "utf8");

function stamp(post, lang) {
  const date = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.date));
  return `<time datetime="${post.date}">${date}</time>`;
}

function layout(lang, slug, title, description, main) {
  const c = copy[lang];
  const alternatives = locales.map(l => `<link rel="alternate" hreflang="${l}" href="${origin}${url(l, slug)}">`).join("\n");
  const switcher = locales.map(l => `<a href="${url(l, slug)}" lang="${l}" hreflang="${l}" ${l === lang ? 'aria-current="page"' : ''}>${l === "en" ? "EN" : "中文"}</a>`).join("");
  return `<!doctype html>
<html lang="${lang === "zh" ? "zh-CN" : "en"}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} | ${c.name}</title>
<meta name="author" content="${c.name}"><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${origin}${url(lang, slug)}">
${alternatives}
<link rel="stylesheet" href="/blog/blog.css">
<script defer src="/blog/language.js"></script>
<script defer src="/view-counter.js"></script>
</head>
<body>
<header><div class="bar"><a class="brand" href="/#/">${c.name}</a>
<div class="controls"><nav aria-label="${c.primary}"><a href="/#/">${c.home}</a><a class="active" href="${url(lang)}" ${slug ? "" : 'aria-current="page"'}>${c.blog}</a><a href="/#/publications">${c.pubs}</a><a href="/#/about">${c.about}</a></nav>
<nav class="languages" aria-label="Language / 语言">${switcher}</nav></div></div></header>
<main>${main}</main>
<footer><a href="/#/">© ${c.name}</a></footer>
</body></html>
`;
}

const tags = (post, lang) => post[lang].tags.map(escape).join(" · ");

function index(posts, lang) {
  const c = copy[lang];
  const entries = posts.map(p => `<article class="entry"><div class="date">${stamp(p, lang)}</div>
<div><h2><a href="${url(lang, p.slug)}">${escape(p[lang].title)}</a></h2><p>${escape(p[lang].summary)}</p><small>${tags(p, lang)}</small></div></article>`).join("\n");
  return layout(lang, "", c.title, c.intro, `<div class="index"><h1>${escape(c.title)}</h1><p class="intro">${c.intro}</p><span data-view-counter="blog"></span><div class="entries">${entries}</div></div>`);
}

function coverFigure(cover, lang) {
  if (!cover) return "";
  const { alt, fallback, caption, videoLabel, sourceLabel } = cover[lang];
  return `<figure class="hero-figure">
<a class="hero-shot" href="${escape(cover.video)}">
<img src="${escape(cover.image)}" alt="${escape(alt)}" onerror="this.parentElement.classList.add('missing')">
<span>${escape(fallback)}</span>
</a>
<figcaption>${escape(caption)} <a href="${escape(cover.video)}">${escape(videoLabel)}</a> · <a href="${escape(cover.source)}">${escape(sourceLabel)}</a></figcaption>
</figure>`;
}

async function article(post, lang) {
  const c = copy[lang], edition = post[lang];
  const raw = await read(`posts/${post.slug}/${lang}.html`);
  const sections = [...raw.matchAll(/<h2 id="([\w-]+)">([^<]+)<\/h2>/g)].map(([, id, heading]) => [id, heading]);
  sections.push(["references", c.sources]);
  const contents = sections.map(([id, heading]) => `<li><a href="#${id}">${heading}</a></li>`).join("");
  const body = raw.replace(/\[([\d,]+)\]/g, (_, group) => {
    const refs = group.split(",").map(n => {
      const [title] = post.references[Number(n) - 1];
      return `<a href="#ref-${n}" aria-label="${escape(title)}">${n}</a>`;
    });
    return `<sup>[${refs.join(", ")}]</sup>`;
  });
  const references = post.references.map(([label, href, report], i) => `<li id="ref-${i+1}"><a href="${escape(href)}">${escape(label)}</a>${report ? ` · <a href="${escape(report)}">${lang === "zh" ? "含原帖引文的报道" : "Report quoting the post"}</a>` : ""}</li>`).join("\n");
  return layout(lang, post.slug, edition.title, edition.summary, `<article class="post">
<div class="mast"><a class="back" href="${url(lang)}">← ${c.back}</a>
<h1>${escape(edition.title)}</h1><p class="byline">${c.name} <span>·</span> ${stamp(post, lang)}<span data-view-counter="blog/${escape(post.slug)}"></span></p><small>${tags(post, lang)}</small></div>
${coverFigure(post.cover, lang)}
<div class="reading"><aside><details open><summary>${c.contents}</summary><ol>${contents}</ol></details></aside>
<div class="prose">${body}<h2 id="references">${c.sources}</h2><ol class="refs">${references}</ol>
<a class="back" href="${url(lang)}">← ${c.back}</a></div></div></article>`);
}

async function page(lang, slug, html) {
  const folder = path.join(out, url(lang, slug).slice("/blog/".length));
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), html);
}

const posts = [];
for (const folder of await readdir(path.join(root, "posts"), { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const meta = JSON.parse(await read(`posts/${folder.name}/meta.json`));
  posts.push({ ...meta, slug: folder.name });
}
posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
for (const lang of locales) {
  await page(lang, "", index(posts, lang));
  for (const post of posts) await page(lang, post.slug, await article(post, lang));
}
for (const file of ["blog.css", "language.js"]) await copyFile(path.join(root, file), path.join(out, file));
