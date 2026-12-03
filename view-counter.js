// Shared page-view counter for static content pages; no local-preview traffic.
(function mountViewCounter(document, location) {
  if (location.hostname !== "liuliu3dv.github.io") return;
  const holder = document.querySelector("[data-view-counter]");
  if (!holder || holder.dataset.viewCounterMounted) return;
  const key = holder.dataset.viewCounter;
  if (!/^[\w-]+(?:\/[\w-]+)*$/.test(key)) return;
  holder.dataset.viewCounterMounted = "true";
  const base = "https://hits.sh/liuliu3dv.github.io/" + key;
  const link = document.createElement("a");
  link.href = base + "/";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.title = "View statistics (page loads, not unique visitors) / 查看访问次数（非独立访客）";
  link.style.cssText = "display:inline-flex;vertical-align:middle;margin-inline-start:.35em";
  const image = document.createElement("img");
  image.alt = "Page views / 访问次数";
  image.referrerPolicy = "no-referrer";
  image.style.cssText = "display:block;height:18px;width:auto";
  image.addEventListener("load", () => {
    link.append(image);
    holder.append(link);
  }, { once: true });
  // The badge request increments the counter. Never load it on listing cards.
  image.src = base + ".svg?style=flat&label=views&color=365a77&labelColor=66727d";
})(document, location);
